import { bi, type Bi } from "@/i18n/T";

/**
 * Los formularios de la web. Ninguno envía nada a un servidor: montan un mensaje con lo rellenado
 * y abren WhatsApp. Aquí se define qué pregunta cada uno, en castellano y en gallego.
 */
export type TipoCampo = "lista" | "texto" | "numero" | "area" | "telefono";

export interface CampoFormulario {
  nombre: string;
  tipo: TipoCampo;
  etiqueta: Bi;
  obligatorio?: boolean;
  /** Solo para `lista`. */
  opciones?: Bi[];
  ayuda?: Bi;
  /** Unidad que se añade al valor en el mensaje (m², m). */
  unidad?: string;
  /** Ocupa las dos columnas. */
  ancho?: boolean;
  autoComplete?: string;
}

export interface DefFormulario {
  saludo: Bi;
  campos: CampoFormulario[];
  enviar: Bi;
  /** Aviso fijo sobre el botón (por ejemplo, cómo adjuntar la foto). */
  aviso?: Bi;
}

const NOMBRE: CampoFormulario = { nombre: "nombre", tipo: "texto", etiqueta: bi("Nombre", "Nome"), obligatorio: true, autoComplete: "name" };
const TELEFONO: CampoFormulario = { nombre: "telefono", tipo: "telefono", etiqueta: bi("Teléfono", "Teléfono"), obligatorio: true, autoComplete: "tel" };
const METROS: CampoFormulario = { nombre: "metros", tipo: "numero", etiqueta: bi("Metros cuadrados", "Metros cadrados"), unidad: "m²" };

export const FORMULARIOS = {
  box: {
    saludo: bi("Hola, quiero un presupuesto para equipar mi centro.", "Ola, quero un orzamento para equipar o meu centro."),
    campos: [
      {
        nombre: "tipo",
        tipo: "lista",
        etiqueta: bi("Tipo de centro", "Tipo de centro"),
        obligatorio: true,
        opciones: [bi("Box de CrossFit", "Box de CrossFit"), bi("Gimnasio funcional", "Ximnasio funcional"), bi("Gimnasio", "Ximnasio"), bi("Estudio o sala de entrenamiento", "Estudio ou sala de adestramento"), bi("Otro", "Outro")],
      },
      METROS,
      {
        nombre: "necesidad",
        tipo: "area",
        etiqueta: bi("Qué necesitas", "Que precisas"),
        obligatorio: true,
        ancho: true,
        ayuda: bi("Por ejemplo: racks, barras y discos, suelo de caucho, cardio, fecha de apertura.", "Por exemplo: racks, barras e discos, chan de caucho, cardio, data de apertura."),
      },
      NOMBRE,
      TELEFONO,
    ],
    enviar: bi("Pedir presupuesto por WhatsApp", "Pedir orzamento por WhatsApp"),
  },
  concellos: {
    saludo: bi("Hola, quiero pedir un presupuesto por escrito.", "Ola, quero pedir un orzamento por escrito."),
    campos: [
      {
        nombre: "entidad",
        tipo: "lista",
        etiqueta: bi("Quién lo pide", "Quen o pide"),
        obligatorio: true,
        opciones: [bi("Concello", "Concello"), bi("Club deportivo", "Club deportivo"), bi("Colegio o instituto", "Colexio ou instituto"), bi("Asociación", "Asociación"), bi("Otro", "Outro")],
      },
      { nombre: "nombreEntidad", tipo: "texto", etiqueta: bi("Nombre de la entidad", "Nome da entidade"), obligatorio: true, autoComplete: "organization" },
      {
        nombre: "necesidad",
        tipo: "area",
        etiqueta: bi("Qué necesitas", "Que precisas"),
        obligatorio: true,
        ancho: true,
        ayuda: bi(
          "Por ejemplo: dos porterías de balonmano y redes para el pabellón, colchonetas para el gimnasio del colegio. Si tienes plazo o partida, dilo aquí.",
          "Por exemplo: dúas porterías de balonmán e redes para o pavillón, colchonetas para o ximnasio do colexio. Se tes prazo ou partida, dío aquí.",
        ),
      },
      { ...NOMBRE, etiqueta: bi("Persona de contacto", "Persoa de contacto") },
      TELEFONO,
    ],
    enviar: bi("Pedir presupuesto por escrito", "Pedir orzamento por escrito"),
  },
  foto: {
    saludo: bi("Hola, os mando las medidas de mi espacio. Ahora adjunto la foto en este chat.", "Ola, mándovos as medidas do meu espazo. Agora adxunto a foto neste chat."),
    campos: [
      {
        nombre: "tipo",
        tipo: "lista",
        etiqueta: bi("Tipo de pista o instalación", "Tipo de pista ou instalación"),
        obligatorio: true,
        opciones: [
          bi("Pista de pádel", "Pista de pádel"),
          bi("Pabellón", "Pavillón"),
          bi("Pista polideportiva exterior", "Pista polideportiva exterior"),
          bi("Campo de fútbol", "Campo de fútbol"),
          bi("Sala o gimnasio", "Sala ou ximnasio"),
          bi("Otra", "Outra"),
        ],
      },
      {
        nombre: "lugar",
        tipo: "lista",
        etiqueta: bi("Interior o exterior", "Interior ou exterior"),
        opciones: [bi("Interior", "Interior"), bi("Exterior", "Exterior")],
      },
      { nombre: "largo", tipo: "numero", etiqueta: bi("Largo, en metros", "Longo, en metros"), unidad: "m", ayuda: bi("Aproximado. Si no lo sabes, déjalo en blanco.", "Aproximado. Se non o sabes, déixao en branco.") },
      { nombre: "ancho", tipo: "numero", etiqueta: bi("Ancho, en metros", "Ancho, en metros"), unidad: "m" },
      {
        nombre: "necesidad",
        tipo: "area",
        etiqueta: bi("Qué quieres hacer", "Que queres facer"),
        obligatorio: true,
        ancho: true,
        ayuda: bi("Por ejemplo: cambiar la moqueta de dos pistas de pádel, poner porterías y redes nuevas.", "Por exemplo: cambiar a moqueta de dúas pistas de pádel, poñer porterías e redes novas."),
      },
      NOMBRE,
    ],
    enviar: bi("Abrir WhatsApp con mis medidas", "Abrir WhatsApp coas miñas medidas"),
    aviso: bi(
      "La foto no se puede adjuntar desde aquí: un enlace de WhatsApp solo lleva texto. Al pulsar se abre el chat con tus medidas escritas; allí pulsas el clip y adjuntas la foto.",
      "A foto non se pode adxuntar desde aquí: unha ligazón de WhatsApp só leva texto. Ao premer ábrese o chat coas túas medidas escritas; alí premes o clip e adxuntas a foto.",
    ),
  },
} satisfies Record<string, DefFormulario>;

export type FormularioId = keyof typeof FORMULARIOS;
