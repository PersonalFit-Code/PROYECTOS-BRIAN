import type { SeccionSlug } from "@/data/catalogo";

/**
 * Los cuatro botones de arriba y lo que enseña cada uno al pulsarlo.
 * TODO LO QUE SE RETOCA DE LA PORTADA ESTÁ AQUÍ: nombres de los botones, titulares, textos,
 * tarjetas de necesidades y mensajes de WhatsApp. Los componentes solo lo pintan.
 *
 * Los textos salen de los bloques que ya tenía la demo (son una propuesta: Laura los revisa).
 * No hay cifras, plazos ni precios.
 */
export type PanelId = "box" | "instalaciones" | "concellos" | "catalogo";

/** Nombre del icono de cada tarjeta. El dibujo se elige en `components/portada/iconos.tsx`. */
export type IconoNecesidad =
  | "fuerza"
  | "cardio"
  | "pesoLibre"
  | "funcional"
  | "suelo"
  | "almacenaje"
  | "padel"
  | "pabellon"
  | "porteria"
  | "red"
  | "canasta"
  | "marcador"
  | "entrenamiento"
  | "gimnasia"
  | "psicomotricidad"
  | "juegos";

export interface Necesidad {
  titulo: string;
  texto: string;
  icono: IconoNecesidad;
  /** Para quién es (solo en «Concellos y clubes»). */
  para?: string;
  /** A qué parte del catálogo lleva. Sin `seccion`, la tarjeta no es un enlace. */
  seccion?: SeccionSlug;
  /** Grupo dentro de la sección: abre el catálogo ya filtrado. Tiene que existir en los datos. */
  grupo?: string;
}

export interface Panel {
  id: PanelId;
  /** Texto del botón de arriba. */
  boton: string;
  /** Letra pequeña sobre el titular del panel. */
  etiqueta: string;
  titulo: string;
  texto: string;
  necesidades: Necesidad[];
  /** Botón principal: abre WhatsApp con `mensaje` ya escrito. */
  cta: { texto: string; mensaje: string };
  /** Enlace secundario, dentro de la web. */
  secundario?: { texto: string; href: string };
}

export const PANELES: Panel[] = [
  {
    id: "box",
    boton: "Equipa tu box",
    etiqueta: "Boxes y gimnasios",
    titulo: "Todo lo que puede equipar un box o un gimnasio",
    texto: "Nos dices los metros y qué quieres montar. Te pasamos un presupuesto con el material y el montaje.",
    necesidades: [
      { titulo: "Zona de fuerza", texto: "Racks, barras y discos.", icono: "fuerza", seccion: "fitness", grupo: "musculacion" },
      { titulo: "Cardio", texto: "Remos, bicis de aire y ski.", icono: "cardio", seccion: "fitness", grupo: "cardio" },
      { titulo: "Peso libre", texto: "Kettlebells, mancuernas y bancos.", icono: "pesoLibre", seccion: "fitness", grupo: "peso-libre" },
      { titulo: "Funcional", texto: "Cajones, balones y cuerdas.", icono: "funcional", seccion: "fitness", grupo: "funcional" },
      { titulo: "Suelo de caucho", texto: "Para la sala y la zona de peso.", icono: "suelo", seccion: "fitness", grupo: "suelos" },
      { titulo: "Almacenaje", texto: "Soportes para barras y material.", icono: "almacenaje", seccion: "fitness", grupo: "almacenaje" },
    ],
    cta: { texto: "Consulta precio y disponibilidad", mensaje: "Hola, quiero equipar un box o un gimnasio. ¿Me pasáis precio y disponibilidad?" },
    secundario: { texto: "Rellenar el formulario", href: "/equipa-tu-box#presupuesto" },
  },
  {
    id: "instalaciones",
    boton: "Instalaciones",
    etiqueta: "Pádel, pabellones y suelos",
    titulo: "Instalaciones deportivas, montadas",
    texto: "Nos cuentas qué instalación tienes o quieres montar. Te preparamos el presupuesto del material y del montaje.",
    necesidades: [
      { titulo: "Pistas de pádel", texto: "Moqueta de la pista, redes y postes.", icono: "padel", seccion: "instalaciones" },
      { titulo: "Pabellones", texto: "Suelo, canastas, porterías y marcadores.", icono: "pabellon", seccion: "instalaciones" },
      { titulo: "Suelos deportivos", texto: "Para pabellones, salas y gimnasios.", icono: "suelo" },
      { titulo: "Porterías", texto: "Fútbol 11, fútbol 7, balonmano y fútbol sala.", icono: "porteria", seccion: "instalaciones", grupo: "porterias" },
      { titulo: "Redes", texto: "De portería, de pádel, de voleibol y de protección.", icono: "red", seccion: "instalaciones", grupo: "redes" },
      { titulo: "Canastas", texto: "Canastas y tableros de baloncesto.", icono: "canasta", seccion: "instalaciones", grupo: "mesas-postes-y-banquillo-de-jugadores" },
    ],
    cta: { texto: "Consulta precio y disponibilidad", mensaje: "Hola, quiero montar o renovar una instalación deportiva. ¿Me pasáis precio y disponibilidad?" },
    secundario: { texto: "Ver instalaciones", href: "/instalaciones" },
  },
  {
    id: "concellos",
    boton: "Concellos y clubes",
    etiqueta: "Concellos, clubes y colegios",
    titulo: "Para el pabellón, el club y el colegio",
    texto: "Trabajamos con clubes y con concellos pequeños. Nos dices qué necesita la instalación y te mandamos un presupuesto por escrito.",
    necesidades: [
      { para: "Pabellón municipal", titulo: "Porterías y redes", texto: "Para el pabellón y el campo.", icono: "porteria", seccion: "instalaciones", grupo: "porterias" },
      { para: "Pabellón municipal", titulo: "Canastas y marcadores", texto: "Canastas, tableros y marcadores.", icono: "marcador", seccion: "instalaciones", grupo: "marcadores-y-sonido" },
      { para: "Club", titulo: "Material de entrenamiento", texto: "Material para entrenar equipos.", icono: "entrenamiento", seccion: "entrenamiento" },
      { para: "Colegio", titulo: "Gimnasia", texto: "Colchonetas, aparatos y trampolines.", icono: "gimnasia", seccion: "gimnasia" },
      { para: "Colegio", titulo: "Psicomotricidad", texto: "Educación psicomotora y educación viaria.", icono: "psicomotricidad", seccion: "psicomotricidad" },
      { para: "Colegio", titulo: "Juegos", texto: "Alternativos, tradicionales y de mesa.", icono: "juegos", seccion: "ocio-y-recreo" },
    ],
    cta: { texto: "Pide presupuesto por escrito", mensaje: "Hola, escribo de un concello, club o colegio. Quiero pedir un presupuesto por escrito." },
    secundario: { texto: "Rellenar el formulario", href: "/instalaciones#presupuesto" },
  },
  {
    id: "catalogo",
    boton: "Catálogo",
    etiqueta: "El catálogo, por secciones",
    titulo: "Para concellos, para equipos, para lo que sea",
    /* El número de productos y las condiciones se añaden al pintar el panel: salen de los datos. */
    texto: "",
    necesidades: [],
    cta: { texto: "Consulta precio y disponibilidad", mensaje: "Hola, busco un producto de vuestro catálogo. ¿Me pasáis precio y disponibilidad?" },
  },
];

/** Dirección de cada panel en la portada: `/#box`, `/#instalaciones`, `/#concellos`, `/#catalogo`. */
export const enlacePanel = (id: PanelId) => `/#${id}`;

/** Dirección del catálogo para una tarjeta. Con grupo, el catálogo se abre ya filtrado. */
export const enlaceNecesidad = (n: Necesidad) => (n.seccion ? `/categoria/${n.seccion}${n.grupo ? `#grupo-${n.grupo}` : ""}` : undefined);
