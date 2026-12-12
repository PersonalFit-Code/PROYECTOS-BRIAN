import { bi, type Bi, type Idioma } from "@/i18n/T";

/**
 * Datos públicos de Grada Sports, tal como salen en su web (teléfono, correo y textos).
 * Nada de aquí es inventado. Lo que falta por confirmar con Laura va en el README.
 */
const TELEFONO_WHATSAPP = "34605220032";

/** Marcador visible de lo que falta por preguntar a Laura. Nunca se rellena con un dato inventado. */
export const PENDIENTE = "[DATO PENDIENTE]";

/** Enlace que abre WhatsApp con el mensaje ya escrito. No envía nada a ningún servidor. */
export const enlaceWhatsApp = (mensaje: string) => `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

/** Mensaje de WhatsApp con el nombre y la referencia del producto. El nombre va como en el catálogo. */
export const mensajeProducto = (producto: { nombre: string; id: string }, idioma: Idioma) =>
  idioma === "gl"
    ? `Ola, quero consultar prezo e dispoñibilidade deste produto: ${producto.nombre} (ref. ${producto.id}).`
    : `Hola, quiero consultar precio y disponibilidad de este producto: ${producto.nombre} (ref. ${producto.id}).`;

export const NEGOCIO = {
  nombre: "Grada Sports",
  lema: bi("Material e instalaciones deportivas en Galicia", "Material e instalacións deportivas en Galicia"),
  /* Textos de su web actual. */
  presentacion: bi(
    "Equipamos gimnasios, boxes, clubes, colegios y ayuntamientos. Un solo interlocutor y primeras marcas para todo el equipamiento.",
    "Equipamos ximnasios, boxes, clubs, colexios e concellos. Un só interlocutor e primeiras marcas para todo o equipamento.",
  ),
  condiciones: bi("Precios, disponibilidad y plazos bajo consulta", "Prezos, dispoñibilidade e prazos baixo consulta"),
  precio: bi("Precio bajo consulta", "Prezo baixo consulta"),
  email: "info@gradasports.es",
  telefono: { display: "605 220 032", tel: "tel:+34605220032" },
  mensajeGeneral: bi("Hola, quiero pedir un presupuesto a Grada Sports.", "Ola, quero pedir un orzamento a Grada Sports."),
} as const;

/** El mismo mensaje de producto en los dos idiomas, para los enlaces que eligen idioma en el navegador. */
export const mensajeProductoBi = (producto: { nombre: string; id: string }): Bi => ({ es: mensajeProducto(producto, "es"), gl: mensajeProducto(producto, "gl") });
