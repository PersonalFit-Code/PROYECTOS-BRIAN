/**
 * Acceso a los negocios. Es el unico sitio desde el que se lee Firestore.
 *
 * Nada de aqui lanza: ante cualquier problema (sin Firebase, documento que no
 * existe, datos incompletos) se devuelve el negocio de ejemplo y se avisa por
 * consola. Una llamada de telefono en curso no se puede caer porque falte un
 * campo en la base de datos.
 */

import { config, TELEFONO_E164 } from "../config";
import { conLimite } from "../util/espera";
import type { Clinica } from "./clinica";
import { CLINICAS_DE_EJEMPLO } from "./clinicasDeEjemplo";
import { fallbackBusiness } from "./fallbackBusiness";
import { EJEMPLOS } from "./negociosDeEjemplo";
import { firestore } from "./firebase";
import { camposQueFaltanRestaurante, esRestaurante, pideReservas, type Restaurante } from "./restaurante";
import { RESTAURANTES_DE_EJEMPLO } from "./restaurantesDeEjemplo";
import type { Accion, Business } from "./types";
import { camposQueFaltanClinica, esClinica, pideCitas } from "./validarClinica";

/**
 * Los tres tipos de negocio que atiende el mismo servidor. Se distinguen por
 * el campo "modo" del documento: "citas", "reservas", o sin el, pedidos.
 */
export type Negocio = Business | Clinica | Restaurante;

const COLECCION = "businesses";

/**
 * Cache en memoria. Los tool-calls llegan varias veces por llamada y cada uno
 * necesita la carta, asi que sin cache se golpearia Firestore en cada uno. Con
 * un TTL corto los cambios de carta o de horario entran en caliente, sin
 * reiniciar el servidor.
 */
const TTL_MS = 60_000;

/**
 * Lo maximo que se espera a Firestore dentro de una llamada en curso. Vapi
 * corta la peticion mucho antes de que a una consulta lenta se le acabe su
 * propio plazo, asi que aqui se corta primero y se sigue con el negocio de
 * ejemplo: el agente atiende aunque la base de datos este torpe.
 */
const MAX_ESPERA_FIRESTORE_MS = 2_500;

const cache = new Map<string, { negocio: Negocio; expira: number }>();

/** Para los tests y para forzar una relectura despues de cambiar un negocio. */
export function invalidateBusinessCache(id?: string): void {
  if (id === undefined) {
    cache.clear();
    return;
  }
  cache.delete(id.trim());
}

// Los avisos de "no hay Firebase" se dan una vez, no en cada tool-call.
let avisadoSinFirebase = false;
let avisadoSinId = false;
/** Negocios que no estan en Firestore y ya se han avisado en el log. */
const avisadosInexistentes = new Set<string>();

function esTextoNoVacio(valor: unknown): boolean {
  return typeof valor === "string" && valor.trim().length > 0;
}

const ACCIONES_VALIDAS: readonly Accion[] = ["pedidos", "reservas"];

/**
 * Comprueba el documento campo a campo y devuelve los que faltan o vienen mal,
 * para poder decir en el log exactamente que es lo que no cuadra.
 *
 * Se exporta para poder probarlo sin levantar Firestore.
 */
export function camposQueFaltan(valor: unknown): string[] {
  if (!valor || typeof valor !== "object" || Array.isArray(valor)) {
    return ["(el documento no es un objeto)"];
  }

  const doc = valor as Record<string, unknown>;
  const faltan: string[] = [];

  const textos = [
    "id",
    "nombre",
    "ciudad",
    "direccion",
    "zonaReparto",
    "zonaHoraria",
    "tipoLabel",
    "categorias",
    "categoriasSingular",
    "pago",
  ];
  for (const campo of textos) {
    if (!esTextoNoVacio(doc[campo])) faltan.push(campo);
  }

  // emailPedidos puede estar vacio, pero tiene que ser texto.
  if (typeof doc.emailPedidos !== "string") faltan.push("emailPedidos");

  // nombreAgente es opcional, pero si esta no puede venir en blanco: el
  // agente se presentaria con un hueco en mitad de la frase.
  if (doc.nombreAgente !== undefined && !esTextoNoVacio(doc.nombreAgente)) {
    faltan.push("nombreAgente");
  }

  // El saludo propio tiene que avisar de que no es una persona: es lo
  // primero que oye el cliente y la ley pide que lo sepa desde el principio.
  if (
    doc.saludo !== undefined &&
    !(esTextoNoVacio(doc.saludo) && /virtual/i.test(doc.saludo as string))
  ) {
    faltan.push('saludo (tiene que decir "asistente virtual")');
  }

  for (const campo of ["estilo", "vozId"]) {
    if (doc[campo] !== undefined && !esTextoNoVacio(doc[campo])) faltan.push(campo);
  }

  // La sugerencia se dice tal cual: en blanco seria una frase vacia.
  if (doc.sugerencia !== undefined && !esTextoNoVacio(doc.sugerencia)) {
    faltan.push("sugerencia");
  }

  // Un numero que Vapi no acepte hace que rechace el asistente entero y la
  // llamada no llega a descolgarse, asi que aqui no se deja pasar.
  if (
    doc.telefonoTraspaso !== undefined &&
    !(typeof doc.telefonoTraspaso === "string" && TELEFONO_E164.test(doc.telefonoTraspaso))
  ) {
    faltan.push("telefonoTraspaso (con prefijo y sin espacios: +34988123456)");
  }

  const acciones = doc.acciones;
  if (
    !Array.isArray(acciones) ||
    acciones.length === 0 ||
    !acciones.every((accion) =>
      ACCIONES_VALIDAS.includes(accion as Accion),
    )
  ) {
    faltan.push("acciones");
  }

  const horario = doc.horario;
  if (!horario || typeof horario !== "object" || Array.isArray(horario)) {
    faltan.push("horario");
  } else {
    const h = horario as Record<string, unknown>;
    for (const campo of ["texto", "ultimoPedidoReparto", "diaCierre"]) {
      if (!esTextoNoVacio(h[campo])) faltan.push(`horario.${campo}`);
    }
  }

  const entrega = doc.entrega;
  if (!entrega || typeof entrega !== "object" || Array.isArray(entrega)) {
    faltan.push("entrega");
  } else {
    const e = entrega as Record<string, unknown>;
    if (typeof e.disponible !== "boolean") faltan.push("entrega.disponible");
    for (const campo of ["gastosEnvioCentimos", "envioGratisDesdeCentimos"]) {
      const importe = e[campo];
      if (typeof importe !== "number" || !Number.isFinite(importe) || importe < 0) {
        faltan.push(`entrega.${campo}`);
      }
    }
    for (const campo of ["tiempoReparto", "tiempoRecogida"]) {
      if (!esTextoNoVacio(e[campo])) faltan.push(`entrega.${campo}`);
    }
  }

  const carta = doc.carta;
  if (!Array.isArray(carta) || carta.length === 0) {
    faltan.push("carta");
  } else {
    for (const [indice, plato] of carta.entries()) {
      if (!plato || typeof plato !== "object" || Array.isArray(plato)) {
        faltan.push(`carta[${indice}]`);
        continue;
      }
      const p = plato as Record<string, unknown>;
      for (const campo of ["id", "nombre", "descripcion"]) {
        if (!esTextoNoVacio(p[campo])) faltan.push(`carta[${indice}].${campo}`);
      }
      const precio = p.precioCentimos;
      if (
        typeof precio !== "number" ||
        !Number.isInteger(precio) ||
        precio < 0
      ) {
        faltan.push(`carta[${indice}].precioCentimos`);
      }
      if (p.sinCocina !== undefined && typeof p.sinCocina !== "boolean") {
        faltan.push(`carta[${indice}].sinCocina`);
      }
    }
  }

  return faltan;
}

/** Type guard estructural: el documento sirve como Business. */
function esBusiness(valor: unknown): valor is Business {
  return camposQueFaltan(valor).length === 0;
}

/**
 * Devuelve el negocio pedido, sea de pedidos o de citas. Si no se puede,
 * devuelve el de ejemplo: el agente sigue atendiendo la llamada aunque sea
 * con la carta de muestra.
 */
export async function getNegocio(id: string): Promise<Negocio> {
  // Los restaurantes de demostracion viven en el codigo y se piden por su id.
  // Sin Firestore se sirven directamente; con Firestore, solo si alli no hay
  // un documento con ese id (ver mas abajo).
  const restauranteDemo = RESTAURANTES_DE_EJEMPLO[id.trim()];
  if (!firestore && restauranteDemo) return restauranteDemo;

  if (!firestore) {
    // Sin Firestore solo se servia el negocio de respaldo, asi que no habia
    // forma de probar una llamada real contra la carta de un negocio
    // concreto. Con NEGOCIO_DE_EJEMPLO se sirve el que se pida, de
    // cualquiera de los dos modos. Solo aqui dentro: con Firestore
    // configurado esto no se mira, para que un despiste en el .env no pueda
    // tapar un negocio de verdad.
    const pedido = config.negocioDeEjemplo;
    const deEjemplo: Negocio | undefined =
      EJEMPLOS[pedido] ?? CLINICAS_DE_EJEMPLO[pedido] ?? RESTAURANTES_DE_EJEMPLO[pedido];
    if (!avisadoSinFirebase) {
      if (pedido && !deEjemplo) {
        const hay = [...Object.keys(EJEMPLOS), ...Object.keys(CLINICAS_DE_EJEMPLO), ...Object.keys(RESTAURANTES_DE_EJEMPLO)].join(", ");
        console.warn(`NEGOCIO_DE_EJEMPLO="${pedido}" no existe. Los que hay: ${hay}.`);
      }
      console.warn(
        deEjemplo
          ? `Firebase no configurado, usando el negocio de ejemplo "${pedido}".`
          : "Firebase no configurado, usando negocio de ejemplo.",
      );
      avisadoSinFirebase = true;
    }
    return deEjemplo ?? fallbackBusiness;
  }

  const buscado = id.trim();
  if (!buscado) {
    if (!avisadoSinId) {
      console.warn(
        "No se ha indicado ningun negocio, usando negocio de ejemplo.",
      );
      avisadoSinId = true;
    }
    return fallbackBusiness;
  }

  const enCache = cache.get(buscado);
  if (enCache && enCache.expira > Date.now()) {
    return enCache.negocio;
  }

  try {
    const documento = await conLimite(
      firestore.collection(COLECCION).doc(buscado).get(),
      MAX_ESPERA_FIRESTORE_MS,
    );

    if (documento === null) {
      console.error(
        `Firestore tardo mas de ${MAX_ESPERA_FIRESTORE_MS} ms en dar el negocio "${buscado}", usando negocio de ejemplo.`,
      );
      return fallbackBusiness;
    }

    if (!documento.exists && restauranteDemo) {
      cache.set(buscado, { negocio: restauranteDemo, expira: Date.now() + TTL_MS });
      return restauranteDemo;
    }

    if (!documento.exists) {
      // El panel pregunta cada pocos segundos: se avisa una vez por negocio
      // y la respuesta se guarda como cualquier otra, para no repetir ni el
      // aviso ni la consulta en cada refresco.
      if (!avisadosInexistentes.has(buscado)) {
        console.warn(
          `El negocio "${buscado}" no existe en /${COLECCION}, usando negocio de ejemplo.`,
        );
        avisadosInexistentes.add(buscado);
      }
      cache.set(buscado, { negocio: fallbackBusiness, expira: Date.now() + TTL_MS });
      return fallbackBusiness;
    }

    avisadosInexistentes.delete(buscado);

    // El id del documento manda sobre el campo id, si viniera distinto.
    const datos: unknown = { ...documento.data(), id: documento.id };

    // El modo decide con que reglas se comprueba. Una clinica no tiene carta
    // ni gastos de envio, asi que pasarla por el validador de pedidos la
    // daria por rota siempre.
    if (pideReservas(datos)) {
      if (!esRestaurante(datos)) {
        console.error(
          `El restaurante "${buscado}" tiene datos incompletos, usando ${restauranteDemo ? "el de demostracion" : "negocio de ejemplo"}. Campos con problemas: ${camposQueFaltanRestaurante(datos).join(", ")}`,
        );
        return restauranteDemo ?? fallbackBusiness;
      }
      cache.set(buscado, { negocio: datos, expira: Date.now() + TTL_MS });
      return datos;
    }

    if (pideCitas(datos)) {
      if (!esClinica(datos)) {
        console.error(
          `La clinica "${buscado}" tiene datos incompletos, usando negocio de ejemplo. Campos con problemas: ${camposQueFaltanClinica(datos).join(", ")}`,
        );
        return fallbackBusiness;
      }
      cache.set(buscado, { negocio: datos, expira: Date.now() + TTL_MS });
      return datos;
    }

    if (!esBusiness(datos)) {
      console.error(
        `El negocio "${buscado}" tiene datos incompletos, usando negocio de ejemplo. Campos con problemas: ${camposQueFaltan(datos).join(", ")}`,
      );
      return fallbackBusiness;
    }

    cache.set(buscado, { negocio: datos, expira: Date.now() + TTL_MS });
    return datos;
  } catch (error) {
    const motivo = error instanceof Error ? error.message : String(error);
    console.error(
      `Error leyendo el negocio "${buscado}", usando negocio de ejemplo: ${motivo}`,
    );
    return fallbackBusiness;
  }
}

/**
 * El negocio, pero solo si es de pedidos.
 *
 * Lo usan el panel de cocina y el calculo de totales, que no saben nada de
 * citas. Si el id resulta ser una clinica se devuelve el de ejemplo, porque
 * una carta vacia romperia el panel y una clinica no tiene pedidos que
 * enseñar.
 */
export async function getBusiness(id: string): Promise<Business> {
  const negocio = await getNegocio(id);
  if (pideCitas(negocio) || pideReservas(negocio)) {
    console.warn(`"${id}" no es un negocio de pedidos y se ha pedido como tal.`);
    return fallbackBusiness;
  }
  return negocio;
}
