import type { Producto, SeccionSlug } from "@/data/catalogo";
import { bi, type Bi } from "@/i18n/T";

/**
 * FICHA TÉCNICA de un producto, sacada SOLO de lo que trae el catálogo de Grada:
 *  · sus especificaciones (pares «clave: valor»), y
 *  · las líneas de la descripción escritas como «Medidas: 140x50 cm».
 * No se calcula ni se deduce nada. Si el catálogo no da medidas, peso o material, la ficha enseña
 * `[DATO PENDIENTE]` para pedírselo a Laura.
 *
 * La tabla «variantes» del catálogo (Peso / Ancho / Alto / Profundo) NO se usa aquí: en varios
 * productos no coincide con las medidas de la descripción (parece el bulto de envío), así que se
 * enseña aparte, con su nombre, sin presentarla como la medida del producto.
 */
const ES_MEDIDA = /^(medidas?|dimensi[oó]n(es)?|tamaño|talla|anch(o|ura)|alt(o|ura)|largo|longitud(es)?|profundidad|fondo|di[aá]metro|grosor|espesor|superficie)\b/i;
const ES_PESO = /^peso\b(?!\s+m[aá]ximo)/i;
const ES_MATERIAL = /^(material(es)?|composici[oó]n)\b/i;

export interface FichaTecnica {
  medidas: [string, string][];
  peso: string | null;
  material: string | null;
  /** Especificaciones que no son medida, peso ni material. */
  otras: [string, string][];
}

export function fichaTecnica(producto: Producto): FichaTecnica {
  const medidas: [string, string][] = [];
  const otras: [string, string][] = [];
  let peso: string | null = null;
  let material: string | null = null;
  const vistas = new Set<string>();

  const apuntar = (clave: string, valor: string, deEspecificacion: boolean) => {
    const c = clave.trim();
    const v = valor.trim();
    if (!c || !v) return;
    if (ES_PESO.test(c)) {
      peso ??= v;
    } else if (ES_MATERIAL.test(c)) {
      material ??= v;
    } else if (ES_MEDIDA.test(c)) {
      const marca = `${c.toLowerCase()}|${v.toLowerCase()}`;
      if (!vistas.has(marca)) {
        vistas.add(marca);
        medidas.push([c, v]);
      }
    } else if (deEspecificacion) {
      otras.push([c, v]);
    }
  };

  for (const [clave, valor] of producto.especificaciones) apuntar(clave, valor, true);
  /* Viñetas de la descripción con forma «Clave: valor» y un número en el valor. */
  for (const punto of producto.puntos) {
    const corte = punto.indexOf(":");
    if (corte > 0 && corte < 40 && /\d/.test(punto.slice(corte + 1))) apuntar(punto.slice(0, corte), punto.slice(corte + 1), false);
  }
  return { medidas, peso, material, otras };
}

/**
 * «PARA QUIÉN VALE» · regla ORIENTATIVA por sección y grupo del catálogo. No es un dato del
 * fabricante: es una pista para quien mira la ficha, y así se rotula. Laura la puede corregir aquí.
 */
export type Publico = "box" | "gimnasio" | "club" | "colegio" | "concello" | "casa";

export const PUBLICOS: Record<Publico, Bi> = {
  box: bi("Box", "Box"),
  gimnasio: bi("Gimnasio", "Ximnasio"),
  club: bi("Club", "Club"),
  colegio: bi("Colegio", "Colexio"),
  concello: bi("Concello", "Concello"),
  casa: bi("Casa", "Casa"),
};

const POR_SECCION: Record<SeccionSlug, Publico[]> = {
  fitness: ["box", "gimnasio"],
  deportes: ["club", "colegio", "concello"],
  gimnasia: ["colegio", "club", "gimnasio"],
  instalaciones: ["concello", "club", "colegio"],
  entrenamiento: ["club", "colegio"],
  psicomotricidad: ["colegio", "concello"],
  "ocio-y-recreo": ["colegio", "concello"],
};

/* Grupos que cambian la regla de su sección. */
const POR_GRUPO: Record<string, Publico[]> = {
  "peso-libre": ["box", "gimnasio", "casa"],
  funcional: ["box", "gimnasio", "club"],
  cardio: ["gimnasio", "box", "casa"],
  "juegos-de-mesa": ["colegio", "concello", "casa"],
  raqueta: ["club", "colegio", "casa"],
};

export const paraQuienVale = (producto: Producto): Publico[] => POR_GRUPO[producto.grupo] ?? POR_SECCION[producto.seccion];
