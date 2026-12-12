import { PENDIENTE } from "@/data/negocio";
import { bi, type Bi } from "@/i18n/T";

/**
 * Preguntas frecuentes de la portada. Solo se afirma lo que Laura ya ha dicho (trabaja en Galicia,
 * material y montaje en un mismo presupuesto, precios bajo consulta). Plazos, transporte y pago
 * NO se saben todavía: van con el marcador visible hasta que ella los confirme.
 */
export const FAQ: { pregunta: Bi; respuesta: Bi }[] = [
  {
    pregunta: bi("¿Cuánto tarda en llegar el material?", "Canto tarda en chegar o material?"),
    respuesta: bi(
      `Depende del producto y de si lo hay en almacén. Te lo decimos al pasarte el presupuesto. Plazos habituales de entrega: ${PENDIENTE}.`,
      `Depende do produto e de se o hai en almacén. Dicímoscho ao pasarche o orzamento. Prazos habituais de entrega: ${PENDIENTE}.`,
    ),
  },
  {
    pregunta: bi("¿Lo montáis vosotros?", "Montádelo vós?"),
    respuesta: bi(
      `Sí. El material y el montaje van en el mismo presupuesto, con un solo interlocutor. Qué incluye el montaje y qué no: ${PENDIENTE}.`,
      `Si. O material e a montaxe van no mesmo orzamento, cun só interlocutor. Que inclúe a montaxe e que non: ${PENDIENTE}.`,
    ),
  },
  {
    pregunta: bi("¿Cómo va el transporte?", "Como vai o transporte?"),
    respuesta: bi(
      `Trabajamos en Galicia. Coste del transporte y zonas de reparto: ${PENDIENTE}.`,
      `Traballamos en Galicia. Custo do transporte e zonas de repartición: ${PENDIENTE}.`,
    ),
  },
  {
    pregunta: bi("¿Qué formas de pago hay?", "Que formas de pagamento hai?"),
    respuesta: bi(
      `Formas de pago, anticipo y financiación: ${PENDIENTE}. Lo cerramos contigo en el presupuesto.`,
      `Formas de pagamento, anticipo e financiamento: ${PENDIENTE}. Pechámolo contigo no orzamento.`,
    ),
  },
  {
    pregunta: bi("¿Por qué no hay precios en la web?", "Por que non hai prezos na web?"),
    respuesta: bi(
      "Porque trabajamos con presupuesto: el precio depende de las cantidades, del montaje y de la disponibilidad. Marca los productos que te interesen y pídenoslo por WhatsApp.",
      "Porque traballamos con orzamento: o prezo depende das cantidades, da montaxe e da dispoñibilidade. Marca os produtos que che interesen e pídenolo por WhatsApp.",
    ),
  },
  {
    pregunta: bi("¿Podéis venir a ver el espacio?", "Podedes vir ver o espazo?"),
    respuesta: bi(
      `Sí, somos de aquí y podemos ir a ver el espacio y medir. Si la visita tiene coste y a qué zonas vais: ${PENDIENTE}.`,
      `Si, somos de aquí e podemos ir ver o espazo e medir. Se a visita ten custo e a que zonas ides: ${PENDIENTE}.`,
    ),
  },
];
