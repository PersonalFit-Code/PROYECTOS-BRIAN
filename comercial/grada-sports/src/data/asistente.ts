import { bi, type Bi } from "@/i18n/T";

/**
 * EL ASISTENTE DE LA PORTADA · preguntas y respuestas fijas.
 * No es inteligencia artificial ni un chat con una persona: es un guion con botones. Todo lo que
 * dice está escrito aquí, en castellano y en gallego. Al final siempre deja un enlace de WhatsApp
 * con el mensaje preparado; no envía nada por su cuenta.
 */
export type PasoId = "inicio" | "centro" | "metros" | "lista" | "instalacion" | "finInstalacion" | "quien" | "finQuien" | "finProducto" | "telefono" | "franja" | "finLlamada";

export interface Opcion {
  texto: Bi;
  ir: PasoId;
  /** Lo que se apunta al elegirla (va al mensaje de WhatsApp). */
  dato?: { clave: "centro" | "instalacion" | "quien" | "franja"; valor: string };
}

export const SALUDO = bi(
  "Hola. Soy el asistente de Grada Sports. No soy una persona ni una inteligencia artificial: te hago dos o tres preguntas y te dejo el WhatsApp preparado para Laura. ¿Qué necesitas?",
  "Ola. Son o asistente de Grada Sports. Non son unha persoa nin unha intelixencia artificial: fágoche dúas ou tres preguntas e déixoche o WhatsApp preparado para Laura. Que precisas?",
);

export const PREGUNTAS: Record<"centro" | "metros" | "instalacion" | "quien" | "telefono" | "franja", Bi> = {
  centro: bi("¿Qué tipo de centro es?", "Que tipo de centro é?"),
  metros: bi("¿Cuántos metros cuadrados tiene, más o menos?", "Cantos metros cadrados ten, máis ou menos?"),
  instalacion: bi("¿Qué instalación es?", "Que instalación é?"),
  quien: bi("¿Desde dónde escribes?", "Desde onde escribes?"),
  telefono: bi("¿A qué teléfono te llamamos?", "A que teléfono te chamamos?"),
  franja: bi("¿Cuándo te viene mejor que te llamemos?", "Cando che vén mellor que te chamemos?"),
};

export const OPCIONES: Record<"inicio" | "centro" | "instalacion" | "quien" | "franja", Opcion[]> = {
  inicio: [
    { texto: bi("Equipar un box o un gimnasio", "Equipar un box ou un ximnasio"), ir: "centro" },
    { texto: bi("Una instalación deportiva", "Unha instalación deportiva"), ir: "instalacion" },
    { texto: bi("Material para un concello, club o colegio", "Material para un concello, club ou colexio"), ir: "quien" },
    { texto: bi("Busco un producto concreto", "Busco un produto concreto"), ir: "finProducto" },
    { texto: bi("Prefiero que me llaméis", "Prefiro que me chamedes"), ir: "telefono" },
  ],
  centro: [
    { texto: bi("Box de CrossFit", "Box de CrossFit"), ir: "metros", dato: { clave: "centro", valor: "box" } },
    { texto: bi("Gimnasio funcional", "Ximnasio funcional"), ir: "metros", dato: { clave: "centro", valor: "funcional" } },
    { texto: bi("Gimnasio", "Ximnasio"), ir: "metros", dato: { clave: "centro", valor: "gimnasio" } },
    { texto: bi("Sala de colegio o de club", "Sala de colexio ou de club"), ir: "metros", dato: { clave: "centro", valor: "sala" } },
  ],
  instalacion: [
    { texto: bi("Pista de pádel", "Pista de pádel"), ir: "finInstalacion", dato: { clave: "instalacion", valor: "padel" } },
    { texto: bi("Pabellón", "Pavillón"), ir: "finInstalacion", dato: { clave: "instalacion", valor: "pabellon" } },
    { texto: bi("Suelo deportivo", "Chan deportivo"), ir: "finInstalacion", dato: { clave: "instalacion", valor: "suelo" } },
    { texto: bi("Porterías, redes o canastas", "Porterías, redes ou canastras"), ir: "finInstalacion", dato: { clave: "instalacion", valor: "porterias" } },
    { texto: bi("Otra", "Outra"), ir: "finInstalacion", dato: { clave: "instalacion", valor: "otra" } },
  ],
  quien: [
    { texto: bi("Un concello", "Un concello"), ir: "finQuien", dato: { clave: "quien", valor: "concello" } },
    { texto: bi("Un club", "Un club"), ir: "finQuien", dato: { clave: "quien", valor: "club" } },
    { texto: bi("Un colegio", "Un colexio"), ir: "finQuien", dato: { clave: "quien", valor: "colegio" } },
  ],
  franja: [
    { texto: bi("Por la mañana", "Pola mañá"), ir: "finLlamada", dato: { clave: "franja", valor: "manana" } },
    { texto: bi("Al mediodía", "Ao mediodía"), ir: "finLlamada", dato: { clave: "franja", valor: "mediodia" } },
    { texto: bi("Por la tarde", "Pola tarde"), ir: "finLlamada", dato: { clave: "franja", valor: "tarde" } },
    { texto: bi("Me da igual", "Dáme igual"), ir: "finLlamada", dato: { clave: "franja", valor: "igual" } },
  ],
};

/** Texto de una opción ya elegida, para escribirlo en el mensaje. */
export function textoDe(grupo: "centro" | "instalacion" | "quien" | "franja", valor: string): Bi {
  return OPCIONES[grupo].find((o) => o.dato?.valor === valor)?.texto ?? bi(valor, valor);
}

/**
 * CALCULADORA «EQUIPA TU BOX» · lista orientativa, SIN precios y SIN cantidades.
 * Sale de una regla fija por tipo de centro. `desde` son los metros a partir de los cuales se
 * propone esa zona (en un local pequeño no cabe un pasillo de trineo, por ejemplo). Es una regla
 * de la demo: Laura la tiene que revisar. Las cantidades y las marcas las cierra ella al ver el espacio.
 */
export interface ZonaMaterial {
  zona: Bi;
  material: Bi;
  desde?: number;
}

export const MATERIAL_POR_CENTRO: Record<string, ZonaMaterial[]> = {
  box: [
    { zona: bi("Zona de fuerza", "Zona de forza"), material: bi("racks o rig, barras olímpicas y discos bumper", "racks ou rig, barras olímpicas e discos bumper") },
    { zona: bi("Peso libre", "Peso libre"), material: bi("kettlebells y mancuernas", "kettlebells e pesas") },
    { zona: bi("Funcional", "Funcional"), material: bi("cajones de salto, balones medicinales y cuerdas", "caixóns de salto, balóns medicinais e cordas") },
    { zona: bi("Suelo", "Chan"), material: bi("suelo de caucho para la sala y la zona de peso", "chan de caucho para a sala e a zona de peso") },
    { zona: bi("Almacenaje", "Almacenaxe"), material: bi("soportes para barras, discos y material", "soportes para barras, discos e material") },
    { zona: bi("Cardio", "Cardio"), material: bi("remos, bicis de aire o ski", "remos, bicis de aire ou ski"), desde: 100 },
    { zona: bi("Pasillo de trineo", "Corredor de trineo"), material: bi("trineo y accesorios", "trineo e accesorios"), desde: 250 },
  ],
  funcional: [
    { zona: bi("Peso libre", "Peso libre"), material: bi("kettlebells, mancuernas y bancos", "kettlebells, pesas e bancos") },
    { zona: bi("Funcional", "Funcional"), material: bi("cajones de salto, balones, cuerdas y material de suspensión", "caixóns de salto, balóns, cordas e material de suspensión") },
    { zona: bi("Suelo", "Chan"), material: bi("suelo de caucho", "chan de caucho") },
    { zona: bi("Almacenaje", "Almacenaxe"), material: bi("soportes para el material", "soportes para o material") },
    { zona: bi("Cardio", "Cardio"), material: bi("remos, bicis de aire o ski", "remos, bicis de aire ou ski"), desde: 100 },
    { zona: bi("Zona de fuerza", "Zona de forza"), material: bi("racks, barras y discos", "racks, barras e discos"), desde: 100 },
  ],
  gimnasio: [
    { zona: bi("Cardio", "Cardio"), material: bi("cintas, bicis y remos", "cintas, bicis e remos") },
    { zona: bi("Musculación", "Musculación"), material: bi("máquinas y racks", "máquinas e racks") },
    { zona: bi("Peso libre", "Peso libre"), material: bi("mancuernas, barras, discos y bancos", "pesas, barras, discos e bancos") },
    { zona: bi("Suelo", "Chan"), material: bi("suelo de caucho en la zona de peso", "chan de caucho na zona de peso") },
    { zona: bi("Almacenaje", "Almacenaxe"), material: bi("soportes para mancuernas y discos", "soportes para pesas e discos") },
    { zona: bi("Clases colectivas", "Clases colectivas"), material: bi("material para una sala de clases", "material para unha sala de clases"), desde: 250 },
  ],
  sala: [
    { zona: bi("Gimnasia", "Ximnasia"), material: bi("colchonetas, quitamiedos, espalderas y bancos suecos", "colchonetas, quitamedos, espaldeiras e bancos suecos") },
    { zona: bi("Entrenamiento", "Adestramento"), material: bi("conos, vallas y escaleras de agilidad", "conos, valos e escaleiras de axilidade") },
    { zona: bi("Psicomotricidad", "Psicomotricidade"), material: bi("figuras de espuma y kits de psicomotricidad", "figuras de escuma e kits de psicomotricidade") },
    { zona: bi("Juegos", "Xogos"), material: bi("juegos alternativos y tradicionales", "xogos alternativos e tradicionais") },
    { zona: bi("Almacenaje", "Almacenaxe"), material: bi("carros para guardar y mover el material", "carros para gardar e mover o material") },
  ],
};

/** Las zonas que tocan para un tipo de centro y unos metros. Sin metros, las que no dependen de ellos. */
export function listaOrientativa(centro: string, metros: number | null): ZonaMaterial[] {
  return (MATERIAL_POR_CENTRO[centro] ?? []).filter((z) => !z.desde || (metros !== null && metros >= z.desde));
}

/** Teléfono español de 9 cifras, con o sin +34 y con espacios. Devuelve las 9 cifras o `null`. */
export function limpiarTelefono(valor: string): string | null {
  const cifras = valor.trim().replace(/[\s().-]/g, "").replace(/^(\+34|0034)/, "");
  return /^[6-9]\d{8}$/.test(cifras) ? cifras : null;
}
