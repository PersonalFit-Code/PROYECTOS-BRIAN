"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Bot, MessageCircle, RotateCcw } from "lucide-react";
import { OPCIONES, PREGUNTAS, SALUDO, limpiarTelefono, listaOrientativa, textoDe, type Opcion, type PasoId } from "@/data/asistente";
import { PENDIENTE, enlaceWhatsApp } from "@/data/negocio";
import T, { bi, type Bi, type Idioma } from "@/i18n/T";
import { useIdioma } from "@/i18n/useIdioma";
import { cn } from "@/lib/utils";

interface Mensaje {
  de: "asistente" | "yo";
  texto: Bi;
}
interface Datos {
  centro?: string;
  metros?: number | null;
  instalacion?: string;
  quien?: string;
  telefono?: string;
  franja?: string;
}

const TXT = {
  titulo: bi("Asistente de presupuesto", "Asistente de orzamento"),
  aviso: bi("Respuestas automáticas. No es una IA ni guarda lo que escribes.", "Respostas automáticas. Non é unha IA nin garda o que escribes."),
  asistente: bi("Asistente", "Asistente"),
  tu: bi("Tú", "Ti"),
  seguir: bi("Seguir", "Seguir"),
  noSe: bi("No lo sé todavía", "Aínda non o sei"),
  metros: bi("Metros cuadrados", "Metros cadrados"),
  telefono: bi("Teléfono", "Teléfono"),
  errMetros: bi("Escribe solo el número de metros. Por ejemplo: 300.", "Escribe só o número de metros. Por exemplo: 300."),
  errTelefono: bi("El teléfono debe tener 9 cifras. Por ejemplo: 600 123 456.", "O teléfono debe ter 9 cifras. Por exemplo: 600 123 456."),
  reiniciar: bi("Empezar de nuevo", "Comezar de novo"),
  enviar: bi("Enviar por WhatsApp", "Enviar por WhatsApp"),
  enviarLista: bi("Enviar esta lista por WhatsApp", "Enviar esta lista por WhatsApp"),
  listaIntro: bi(
    "Esto es lo que se suele montar. Es orientativo y no lleva precios: las cantidades y las marcas las cerramos al ver el espacio.",
    "Isto é o que se adoita montar. É orientativo e non leva prezos: as cantidades e as marcas pechámolas ao ver o espazo.",
  ),
  finInstalacion: bi(
    "Hecho. Te dejo el mensaje preparado. Si tienes una foto del espacio, adjúntala en el propio chat de WhatsApp.",
    "Feito. Déixoche a mensaxe preparada. Se tes unha foto do espazo, adxúntaa no propio chat de WhatsApp.",
  ),
  verInstalaciones: bi("Dar las medidas de mi espacio", "Dar as medidas do meu espazo"),
  finQuien: bi("Hecho. Te preparamos un presupuesto por escrito. Te dejo el mensaje listo.", "Feito. Preparámosche un orzamento por escrito. Déixoche a mensaxe lista."),
  verConcellos: bi("Ver los pasos de compra", "Ver os pasos de compra"),
  finProducto: bi(
    "El catálogo va por secciones. Marca lo que te interese con «Añadir a mi lista» y envíalo todo junto. O escríbenos y lo buscamos contigo.",
    "O catálogo vai por seccións. Marca o que che interese con «Engadir á miña lista» e envíao todo xunto. Ou escríbenos e buscámolo contigo.",
  ),
  verCatalogo: bi("Ir al catálogo", "Ir ao catálogo"),
  finLlamada: bi(
    `Listo. Esto no se envía solo: al pulsar se abre WhatsApp con tu teléfono y tu franja, y lo envías tú. Horario de llamadas: ${PENDIENTE}.`,
    `Listo. Isto non se envía só: ao premer ábrese WhatsApp co teu teléfono e a túa franxa, e envíalo ti. Horario de chamadas: ${PENDIENTE}.`,
  ),
};

/** El mensaje de WhatsApp de cada final, en el idioma elegido. */
function mensajeFinal(paso: PasoId, d: Datos, i: Idioma): string {
  const gl = i === "gl";
  switch (paso) {
    case "lista": {
      const zonas = listaOrientativa(d.centro ?? "", d.metros ?? null);
      return [
        gl ? "Ola, quero equipar un centro." : "Hola, quiero equipar un centro.",
        `${gl ? "Tipo de centro" : "Tipo de centro"}: ${textoDe("centro", d.centro ?? "")[i]}`,
        d.metros ? `${gl ? "Metros" : "Metros"}: ${d.metros} m²` : gl ? "Metros: aínda non o sei" : "Metros: todavía no lo sé",
        gl ? "Lista orientativa do asistente da web:" : "Lista orientativa del asistente de la web:",
        ...zonas.map((z) => `- ${z.zona[i]}: ${z.material[i]}`),
        gl ? "Pasádesme prezo e dispoñibilidade?" : "¿Me pasáis precio y disponibilidad?",
      ].join("\n");
    }
    case "finInstalacion":
      return gl
        ? `Ola, quero un orzamento para unha instalación deportiva.\nTipo: ${textoDe("instalacion", d.instalacion ?? "").gl}`
        : `Hola, quiero un presupuesto para una instalación deportiva.\nTipo: ${textoDe("instalacion", d.instalacion ?? "").es}`;
    case "finQuien":
      return gl
        ? `Ola, escribo desde ${textoDe("quien", d.quien ?? "").gl.toLowerCase()}. Quero pedir un orzamento por escrito.`
        : `Hola, escribo desde ${textoDe("quien", d.quien ?? "").es.toLowerCase()}. Quiero pedir un presupuesto por escrito.`;
    case "finLlamada":
      return gl
        ? `Ola, prefiro que me chamedes.\nTeléfono: ${d.telefono}\nCando: ${textoDe("franja", d.franja ?? "").gl.toLowerCase()}`
        : `Hola, prefiero que me llaméis.\nTeléfono: ${d.telefono}\nCuándo: ${textoDe("franja", d.franja ?? "").es.toLowerCase()}`;
    default:
      return gl ? "Ola, busco un produto e non o atopo na vosa web. Axudádesme?" : "Hola, busco un producto y no lo encuentro en vuestra web. ¿Me ayudáis?";
  }
}

const FINALES: PasoId[] = ["lista", "finInstalacion", "finQuien", "finProducto", "finLlamada"];
const boton = "inline-flex min-h-11 items-center justify-center gap-2 border border-marino bg-white px-4 py-2 text-left text-[15px] leading-snug font-medium text-marino transition-colors hover:bg-marino hover:text-white";

/**
 * Asistente que presupuesta. PARECE un chat, pero es un guion fijo con botones (`data/asistente.ts`):
 * no hay IA ni servidor. Lleva dentro la calculadora «Equipa tu box» (tipo de centro + metros →
 * lista orientativa sin precios) y «Te llamo yo» (teléfono + franja). Todo acaba en un enlace de
 * WhatsApp con el mensaje ya escrito, que la persona envía si quiere.
 *
 * Accesibilidad: la conversación es un `role="log"` (el lector de pantalla lee cada mensaje nuevo),
 * las respuestas son botones normales y, al avanzar, el foco pasa a la primera respuesta nueva.
 */
export default function Asistente() {
  const idioma = useIdioma();
  const id = useId();
  const [mensajes, setMensajes] = useState<Mensaje[]>([{ de: "asistente", texto: SALUDO }]);
  const [paso, setPaso] = useState<PasoId>("inicio");
  const [datos, setDatos] = useState<Datos>({});
  const [error, setError] = useState<Bi | null>(null);
  const charla = useRef<HTMLDivElement>(null);
  const respuestas = useRef<HTMLDivElement>(null);
  const movido = useRef(false);

  /* Al avanzar: la charla baja hasta el último mensaje y el foco va a la primera respuesta.
     No al cargar la página: el asistente está más abajo y no debe robar el foco ni mover el scroll. */
  useEffect(() => {
    if (!movido.current) return;
    if (charla.current) charla.current.scrollTop = charla.current.scrollHeight;
    respuestas.current?.querySelector<HTMLElement>("input, button, a")?.focus({ preventScroll: true });
  }, [paso, mensajes.length]);

  const avanzar = (yo: Bi, siguiente: PasoId, nuevos: Datos) => {
    movido.current = true;
    const d = { ...datos, ...nuevos };
    const del: Mensaje[] = [{ de: "yo", texto: yo }];
    if (siguiente in PREGUNTAS) del.push({ de: "asistente", texto: PREGUNTAS[siguiente as keyof typeof PREGUNTAS] });
    if (siguiente === "lista") del.push({ de: "asistente", texto: TXT.listaIntro });
    if (siguiente === "finInstalacion") del.push({ de: "asistente", texto: TXT.finInstalacion });
    if (siguiente === "finQuien") del.push({ de: "asistente", texto: TXT.finQuien });
    if (siguiente === "finProducto") del.push({ de: "asistente", texto: TXT.finProducto });
    if (siguiente === "finLlamada") del.push({ de: "asistente", texto: TXT.finLlamada });
    setDatos(d);
    setMensajes((m) => [...m, ...del]);
    setError(null);
    setPaso(siguiente);
  };

  const elegir = (o: Opcion) => avanzar(o.texto, o.ir, o.dato ? { [o.dato.clave]: o.dato.valor } : {});

  const reiniciar = () => {
    movido.current = true;
    setMensajes([{ de: "asistente", texto: SALUDO }]);
    setDatos({});
    setError(null);
    setPaso("inicio");
  };

  const alEnviarMetros = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const valor = String(new FormData(e.currentTarget).get("metros") ?? "").trim();
    if (!/^\d{1,5}$/.test(valor) || Number(valor) < 1) return setError(TXT.errMetros);
    avanzar(bi(`${valor} m²`, `${valor} m²`), "lista", { metros: Number(valor) });
  };

  const alEnviarTelefono = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const limpio = limpiarTelefono(String(new FormData(e.currentTarget).get("telefono") ?? ""));
    if (!limpio) return setError(TXT.errTelefono);
    const visto = limpio.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
    avanzar(bi(visto, visto), "franja", { telefono: visto });
  };

  const final = FINALES.includes(paso);
  const zonas = paso === "lista" ? listaOrientativa(datos.centro ?? "", datos.metros ?? null) : [];
  const enlaceWA = (texto: Bi) => (
    <a href={enlaceWhatsApp(mensajeFinal(paso, datos, idioma))} target="_blank" rel="noopener noreferrer" data-asistente-wa className="inline-flex min-h-12 items-center justify-center gap-2 bg-marca-oscuro px-5 py-2 text-[14px] font-medium tracking-[0.06em] text-white uppercase transition-colors hover:bg-marino">
      <MessageCircle aria-hidden className="size-4 shrink-0" /> <T t={texto} />
    </a>
  );
  const enlaceDentro = (href: string, texto: Bi) => (
    <Link href={href} className={boton}>
      <T t={texto} /> <ArrowRight aria-hidden className="size-4 shrink-0" />
    </Link>
  );

  let controles: ReactNode;
  if (paso === "metros") {
    controles = (
      <form onSubmit={alEnviarMetros} noValidate className="flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-1 basis-40">
          <label htmlFor={`${id}-metros`} className="block text-[14px] font-bold text-marino">
            <T t={TXT.metros} />
          </label>
          <input id={`${id}-metros`} name="metros" type="text" inputMode="numeric" autoComplete="off" className="campo mt-1" aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
        </div>
        <button type="submit" className={cn(boton, "min-h-12 bg-marino text-white hover:bg-marino-hondo")}>
          <T t={TXT.seguir} />
        </button>
        <button type="button" className={cn(boton, "min-h-12")} onClick={() => avanzar(TXT.noSe, "lista", { metros: null })}>
          <T t={TXT.noSe} />
        </button>
      </form>
    );
  } else if (paso === "telefono") {
    controles = (
      <form onSubmit={alEnviarTelefono} noValidate className="flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-1 basis-48">
          <label htmlFor={`${id}-telefono`} className="block text-[14px] font-bold text-marino">
            <T t={TXT.telefono} />
          </label>
          <input id={`${id}-telefono`} name="telefono" type="tel" inputMode="tel" autoComplete="tel" className="campo mt-1" aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
        </div>
        <button type="submit" className={cn(boton, "min-h-12 bg-marino text-white hover:bg-marino-hondo")}>
          <T t={TXT.seguir} />
        </button>
      </form>
    );
  } else if (final) {
    controles = (
      <div className="flex flex-wrap gap-2">
        {enlaceWA(paso === "lista" ? TXT.enviarLista : TXT.enviar)}
        {paso === "finInstalacion" ? enlaceDentro("/instalaciones#foto", TXT.verInstalaciones) : null}
        {paso === "finQuien" ? enlaceDentro("/concellos#pasos", TXT.verConcellos) : null}
        {paso === "finProducto" ? enlaceDentro("/catalogo", TXT.verCatalogo) : null}
      </div>
    );
  } else {
    controles = (
      <ul className="flex flex-wrap gap-2">
        {OPCIONES[paso as keyof typeof OPCIONES].map((o) => (
          <li key={o.texto.es}>
            <button type="button" className={boton} onClick={() => elegir(o)}>
              <T t={o.texto} />
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="flex h-full flex-col border border-linea bg-white">
      <div className="flex items-center gap-3 border-b border-linea bg-niebla px-4 py-3">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-marino text-white">
          <Bot aria-hidden className="size-5" strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          <h3 className="subtitular text-[18px]">
            <T t={TXT.titulo} />
          </h3>
          <p className="text-[13px] leading-snug text-gris">
            <T t={TXT.aviso} />
          </p>
        </div>
      </div>

      <div ref={charla} role="log" aria-live="polite" aria-label={TXT.titulo[idioma]} tabIndex={0} className="max-h-80 min-h-40 flex-1 space-y-2.5 overflow-y-auto overscroll-contain p-4">
        {mensajes.map((m, i) => (
          <p key={i} className={cn("w-fit max-w-[88%] px-3.5 py-2.5 text-[15px] leading-snug", m.de === "yo" ? "ml-auto rounded-2xl rounded-br-sm bg-marca-oscuro text-white" : "rounded-2xl rounded-bl-sm bg-niebla text-marino")}>
            <span className="sr-only">
              <T t={m.de === "yo" ? TXT.tu : TXT.asistente} />:{" "}
            </span>
            <T t={m.texto} />
          </p>
        ))}
        {paso === "lista" ? (
          <ul data-asistente-lista className="max-w-[88%] space-y-1.5 rounded-2xl rounded-bl-sm bg-niebla px-3.5 py-3 text-[15px] leading-snug text-marino">
            {zonas.map((z) => (
              <li key={z.zona.es}>
                <strong className="font-extrabold">
                  <T t={z.zona} />:
                </strong>{" "}
                <T t={z.material} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div ref={respuestas} role="group" aria-label={idioma === "gl" ? "As túas respostas" : "Tus respuestas"} className="border-t border-linea p-4">
        {controles}
        {error ? (
          <p id={`${id}-error`} role="alert" className="mt-2 text-[14px] font-semibold text-error">
            <T t={error} />
          </p>
        ) : null}
        {paso !== "inicio" ? (
          <button type="button" onClick={reiniciar} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] text-gris uppercase underline-offset-4 hover:text-marino hover:underline">
            <RotateCcw aria-hidden className="size-4" /> <T t={TXT.reiniciar} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
