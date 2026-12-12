import type { SeccionSlug } from "@/data/catalogo";
import { SECCIONES } from "@/data/catalogo";
import { bi, type Bi } from "@/i18n/T";

/**
 * Los cuatro apartados de la web. Cada uno tiene su página (`/box`, `/instalaciones`, `/concellos`,
 * `/catalogo`) y más adelante será un subdominio (`box.gradasports.es`), así que cada uno lleva su
 * propia portada y su propio menú de subapartados.
 *
 * TODO LO QUE SE RETOCA DE LOS APARTADOS ESTÁ AQUÍ, en castellano y en gallego: nombres, titulares,
 * textos, tarjetas de necesidades, subapartados del menú y mensajes de WhatsApp.
 *
 * Los textos son una propuesta: Laura los revisa. No hay cifras, plazos ni precios.
 */
export type ApartadoId = "box" | "instalaciones" | "concellos" | "catalogo";

/** Nombre del icono de cada tarjeta. El dibujo se elige en `components/apartado/iconos.tsx`. */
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
  titulo: Bi;
  texto: Bi;
  icono: IconoNecesidad;
  /** Para quién es (solo en «Concellos y clubes»). */
  para?: Bi;
  /** A qué parte del catálogo lleva. Sin `seccion`, la tarjeta no es un enlace. */
  seccion?: SeccionSlug;
  /** Grupo dentro de la sección: abre el catálogo ya filtrado. Tiene que existir en los datos. */
  grupo?: string;
}

/** Una entrada del menú desplegable del apartado. */
export interface Subapartado {
  nombre: Bi;
  href: string;
}

export interface Apartado {
  id: ApartadoId;
  ruta: string;
  /** Nombre corto: botón de la portada y del menú. */
  nombre: Bi;
  /** Letra pequeña sobre el titular. */
  etiqueta: Bi;
  titulo: Bi;
  texto: Bi;
  /** Foto de fondo de su portada (de `public/escenas`). */
  fondo: string;
  necesidades: Necesidad[];
  subapartados: Subapartado[];
  /** Mensaje de WhatsApp del botón principal. */
  mensaje: Bi;
}

export const CONSULTA = bi("Consulta precio y disponibilidad", "Consulta prezo e dispoñibilidade");

export const APARTADOS: Apartado[] = [
  {
    id: "box",
    ruta: "/box",
    nombre: bi("Equipa tu box", "Equipa o teu box"),
    etiqueta: bi("Boxes y gimnasios", "Boxes e ximnasios"),
    titulo: bi("Equipa tu box o tu gimnasio desde cero", "Equipa o teu box ou o teu ximnasio desde cero"),
    texto: bi(
      "Nos dices los metros y qué quieres montar. Te pasamos un presupuesto con el material y el montaje.",
      "Disnos os metros e que queres montar. Pasámosche un orzamento co material e a montaxe.",
    ),
    fondo: "/escenas/hero1.webp",
    necesidades: [
      { titulo: bi("Zona de fuerza", "Zona de forza"), texto: bi("Racks, barras y discos.", "Racks, barras e discos."), icono: "fuerza", seccion: "fitness", grupo: "musculacion" },
      { titulo: bi("Cardio", "Cardio"), texto: bi("Remos, bicis de aire y ski.", "Remos, bicis de aire e ski."), icono: "cardio", seccion: "fitness", grupo: "cardio" },
      { titulo: bi("Peso libre", "Peso libre"), texto: bi("Kettlebells, mancuernas y bancos.", "Kettlebells, pesas e bancos."), icono: "pesoLibre", seccion: "fitness", grupo: "peso-libre" },
      { titulo: bi("Funcional", "Funcional"), texto: bi("Cajones, balones y cuerdas.", "Caixóns, balóns e cordas."), icono: "funcional", seccion: "fitness", grupo: "funcional" },
      { titulo: bi("Suelo de caucho", "Chan de caucho"), texto: bi("Para la sala y la zona de peso.", "Para a sala e a zona de peso."), icono: "suelo", seccion: "fitness", grupo: "suelos" },
      { titulo: bi("Almacenaje", "Almacenaxe"), texto: bi("Soportes para barras y material.", "Soportes para barras e material."), icono: "almacenaje", seccion: "fitness", grupo: "almacenaje" },
    ],
    subapartados: [
      { nombre: bi("Qué equipamos", "Que equipamos"), href: "/box#que-equipamos" },
      { nombre: bi("Paquetes por tipo de centro", "Paquetes por tipo de centro"), href: "/box#paquetes" },
      { nombre: bi("Material de muestra", "Material de mostra"), href: "/box#material" },
      { nombre: bi("El caso de O Carballiño", "O caso do Carballiño"), href: "/box#caso" },
      { nombre: bi("Pide presupuesto", "Pide orzamento"), href: "/box#presupuesto" },
    ],
    mensaje: bi(
      "Hola, quiero equipar un box o un gimnasio. ¿Me pasáis precio y disponibilidad?",
      "Ola, quero equipar un box ou un ximnasio. Pasádesme prezo e dispoñibilidade?",
    ),
  },
  {
    id: "instalaciones",
    ruta: "/instalaciones",
    nombre: bi("Instalaciones", "Instalacións"),
    etiqueta: bi("Pádel, pabellones y suelos", "Pádel, pavillóns e chans"),
    titulo: bi("Instalaciones deportivas, montadas", "Instalacións deportivas, montadas"),
    texto: bi(
      "Nos cuentas qué instalación tienes o quieres montar. Te preparamos el presupuesto del material y del montaje.",
      "Cóntasnos que instalación tes ou queres montar. Preparámosche o orzamento do material e da montaxe.",
    ),
    fondo: "/escenas/instalaciones.webp",
    necesidades: [
      { titulo: bi("Pistas de pádel", "Pistas de pádel"), texto: bi("Moqueta de la pista, redes y postes.", "Moqueta da pista, redes e postes."), icono: "padel", seccion: "instalaciones" },
      { titulo: bi("Pabellones", "Pavillóns"), texto: bi("Suelo, canastas, porterías y marcadores.", "Chan, canastras, porterías e marcadores."), icono: "pabellon", seccion: "instalaciones" },
      { titulo: bi("Suelos deportivos", "Chans deportivos"), texto: bi("Para pabellones, salas y gimnasios.", "Para pavillóns, salas e ximnasios."), icono: "suelo" },
      { titulo: bi("Porterías", "Porterías"), texto: bi("Fútbol 11, fútbol 7, balonmano y fútbol sala.", "Fútbol 11, fútbol 7, balonmán e fútbol sala."), icono: "porteria", seccion: "instalaciones", grupo: "porterias" },
      { titulo: bi("Redes", "Redes"), texto: bi("De portería, de pádel, de voleibol y de protección.", "De portería, de pádel, de voleibol e de protección."), icono: "red", seccion: "instalaciones", grupo: "redes" },
      { titulo: bi("Canastas", "Canastras"), texto: bi("Canastas y tableros de baloncesto.", "Canastras e taboleiros de baloncesto."), icono: "canasta", seccion: "instalaciones", grupo: "mesas-postes-y-banquillo-de-jugadores" },
    ],
    subapartados: [
      { nombre: bi("Qué instalamos", "Que instalamos"), href: "/instalaciones#que-instalamos" },
      { nombre: bi("Mándame una foto de tu espacio", "Mándame unha foto do teu espazo"), href: "/instalaciones#foto" },
      { nombre: bi("Material de muestra", "Material de mostra"), href: "/instalaciones#material" },
    ],
    mensaje: bi(
      "Hola, quiero montar o renovar una instalación deportiva. ¿Me pasáis precio y disponibilidad?",
      "Ola, quero montar ou renovar unha instalación deportiva. Pasádesme prezo e dispoñibilidade?",
    ),
  },
  {
    id: "concellos",
    ruta: "/concellos",
    nombre: bi("Concellos y clubes", "Concellos e clubs"),
    etiqueta: bi("Concellos, clubes y colegios", "Concellos, clubs e colexios"),
    titulo: bi("Para el pabellón, el club y el colegio", "Para o pavillón, o club e o colexio"),
    texto: bi(
      "Trabajamos con clubes y con concellos pequeños. Nos dices qué necesita la instalación y te mandamos un presupuesto por escrito.",
      "Traballamos con clubs e con concellos pequenos. Disnos que precisa a instalación e mandámosche un orzamento por escrito.",
    ),
    fondo: "/escenas/deportes.webp",
    necesidades: [
      { para: bi("Pabellón municipal", "Pavillón municipal"), titulo: bi("Porterías y redes", "Porterías e redes"), texto: bi("Para el pabellón y el campo.", "Para o pavillón e o campo."), icono: "porteria", seccion: "instalaciones", grupo: "porterias" },
      { para: bi("Pabellón municipal", "Pavillón municipal"), titulo: bi("Canastas y marcadores", "Canastras e marcadores"), texto: bi("Canastas, tableros y marcadores.", "Canastras, taboleiros e marcadores."), icono: "marcador", seccion: "instalaciones", grupo: "marcadores-y-sonido" },
      { para: bi("Club", "Club"), titulo: bi("Material de entrenamiento", "Material de adestramento"), texto: bi("Material para entrenar equipos.", "Material para adestrar equipos."), icono: "entrenamiento", seccion: "entrenamiento" },
      { para: bi("Colegio", "Colexio"), titulo: bi("Gimnasia", "Ximnasia"), texto: bi("Colchonetas, aparatos y trampolines.", "Colchonetas, aparellos e trampolíns."), icono: "gimnasia", seccion: "gimnasia" },
      { para: bi("Colegio", "Colexio"), titulo: bi("Psicomotricidad", "Psicomotricidade"), texto: bi("Educación psicomotora y educación viaria.", "Educación psicomotora e educación viaria."), icono: "psicomotricidad", seccion: "psicomotricidad" },
      { para: bi("Colegio", "Colexio"), titulo: bi("Juegos", "Xogos"), texto: bi("Alternativos, tradicionales y de mesa.", "Alternativos, tradicionais e de mesa."), icono: "juegos", seccion: "ocio-y-recreo" },
    ],
    subapartados: [
      { nombre: bi("Para quién", "Para quen"), href: "/concellos#para-quien" },
      { nombre: bi("Fichas técnicas y presupuesto formal", "Fichas técnicas e orzamento formal"), href: "/concellos#documentacion" },
      { nombre: bi("Pasos de compra", "Pasos de compra"), href: "/concellos#pasos" },
      { nombre: bi("Pide presupuesto por escrito", "Pide orzamento por escrito"), href: "/concellos#presupuesto" },
    ],
    mensaje: bi(
      "Hola, escribo de un concello, club o colegio. Quiero pedir un presupuesto por escrito.",
      "Ola, escribo dun concello, club ou colexio. Quero pedir un orzamento por escrito.",
    ),
  },
  {
    id: "catalogo",
    ruta: "/catalogo",
    nombre: bi("Catálogo", "Catálogo"),
    etiqueta: bi("El catálogo, por secciones", "O catálogo, por seccións"),
    titulo: bi("Para concellos, para equipos, para lo que sea", "Para concellos, para equipos, para o que sexa"),
    texto: bi(
      "Primeras marcas, por secciones. Precios, disponibilidad y plazos bajo consulta.",
      "Primeiras marcas, por seccións. Prezos, dispoñibilidade e prazos baixo consulta.",
    ),
    fondo: "/escenas/hero2.webp",
    necesidades: [],
    /* Los nombres de las secciones salen del catálogo: no se traducen. */
    subapartados: SECCIONES.map((s) => ({ nombre: bi(s.nombre, s.nombre), href: `/categoria/${s.slug}` })),
    mensaje: bi(
      "Hola, busco un producto de vuestro catálogo. ¿Me pasáis precio y disponibilidad?",
      "Ola, busco un produto do voso catálogo. Pasádesme prezo e dispoñibilidade?",
    ),
  },
];

export const apartadoPorId = (id: ApartadoId) => APARTADOS.find((a) => a.id === id)!;

/** Qué apartado corresponde a una dirección. El catálogo incluye las secciones y las fichas. */
export function apartadoDeRuta(pathname: string): ApartadoId | null {
  if (pathname.startsWith("/box")) return "box";
  if (pathname.startsWith("/instalaciones")) return "instalaciones";
  if (pathname.startsWith("/concellos")) return "concellos";
  if (pathname.startsWith("/catalogo") || pathname.startsWith("/categoria") || pathname.startsWith("/producto")) return "catalogo";
  return null;
}

/** Dirección del catálogo para una tarjeta. Con grupo, el catálogo se abre ya filtrado. */
export const enlaceNecesidad = (n: Necesidad) => (n.seccion ? `/categoria/${n.seccion}${n.grupo ? `#grupo-${n.grupo}` : ""}` : undefined);
