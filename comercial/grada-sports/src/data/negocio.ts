/**
 * Datos públicos de Grada Sports, tal como salen en su web (teléfono, correo y textos).
 * Nada de aquí es inventado. Lo que falta por confirmar con Laura va en el README.
 */
const TELEFONO_WHATSAPP = "34605220032";

/** Enlace que abre WhatsApp con el mensaje ya escrito. No envía nada a ningún servidor. */
export const enlaceWhatsApp = (mensaje: string) => `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

/** Texto único del botón de cada producto (tarjeta y ficha). */
export const CTA_PRODUCTO = "Consulta precio y disponibilidad";

/** WhatsApp con el nombre y la referencia del producto ya escritos. */
export const enlaceWhatsAppProducto = (producto: { nombre: string; id: string }) =>
  enlaceWhatsApp(`Hola, quiero consultar precio y disponibilidad de este producto: ${producto.nombre} (ref. ${producto.id}).`);

export const NEGOCIO = {
  nombre: "Grada Sports",
  lema: "Equipamos tu espacio deportivo en Galicia",
  /* Textos de su web actual. */
  presentacion: "Equipamos gimnasios, boxes, clubes, colegios y ayuntamientos. Un solo interlocutor y primeras marcas para todo el equipamiento.",
  condiciones: "Precios, disponibilidad y plazos bajo consulta",
  email: "info@gradasports.es",
  telefono: { display: "605 220 032", tel: "tel:+34605220032" },
  whatsapp: enlaceWhatsApp("Hola, quiero pedir un presupuesto a Grada Sports."),
} as const;

/** Por qué Grada Sports: lo que contó Laura, sin cifras. */
export const VENTAJAS = [
  { titulo: "Somos de aquí", texto: "Trabajamos en Galicia. Hablas con alguien que conoce tu zona y puede ir a ver el espacio." },
  { titulo: "Material y montaje en uno", texto: "El equipamiento y su instalación van en el mismo presupuesto. No tienes que coordinar a varios proveedores." },
  { titulo: "Un solo interlocutor", texto: "Una persona lleva tu proyecto de principio a fin, con primeras marcas para todo el equipamiento." },
] as const;
