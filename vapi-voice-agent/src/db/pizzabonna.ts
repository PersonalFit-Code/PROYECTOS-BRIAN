/**
 * Pizza Bonna: Rua Ramon Puga 63, Ourense. Tel. 988 61 84 22, pizzabonna.com.
 *
 * Ficha del 4 de diciembre de 2026. Tres avisos para quien la toque:
 *
 * 1. LA CARTA ESTA INCOMPLETA. Brian paso solo un trozo: de las minis, de la
 *    23 a la 28; de las medianas, de la 24 a la 28; de las familiares, de la
 *    25 a la 28. Faltan las pizzas 1 a 22 y lo que haya de entrantes y
 *    postres. El agente solo ofrece lo que hay aqui.
 * 2. Varios precios vienen como "Desde": se ha puesto ese precio. Falta saber
 *    que lo hace subir (extras, masa...).
 * 3. Los gastos de envio, el minimo y la zona de reparto NO se saben: lo de
 *    abajo es provisional y hay que confirmarlo con el local antes de coger
 *    una llamada de un cliente de verdad.
 *
 * El horario (todos los dias de 12 a 16 y de 20 a 24) y la direccion salen de
 * su ficha de Google.
 */

import type { Business, MenuItem } from "./types";

const SALSA_A_ELEGIR =
  "a elegir salsa: boloñesa, carbonara o cuatro quesos. Pregunta cual quiere y ponla en las notas del pedido";

const pizza = (
  id: string,
  nombre: string,
  descripcion: string,
  precioCentimos: number,
): MenuItem => ({ id, nombre, descripcion, precioCentimos });

export const PIZZA_BONNA: Business = {
  id: "pizzabonna",
  nombre: "Pizza Bonna",
  ciudad: "Ourense",
  direccion: "Rua Ramon Puga 63, Ourense",
  // PENDIENTE DE CONFIRMAR.
  zonaReparto: "Ourense capital",
  zonaHoraria: "Europe/Madrid",
  tipoLabel: "pizzeria",
  categorias: "pizzas, pastas, hamburguesas y pollo asado",
  categoriasSingular: "pizza",
  acciones: ["pedidos"],

  nombreAgente: "Cholo",
  saludo:
    "¡Boas! Pizza Bonna, soy Cholo, el asistente virtual: yo cojo el teléfono y ellos amasan. " +
    "Venga, ¿qué te pongo?",
  // "Pablo - Cercano y claro, agente de voz", de la Voice Library de
  // ElevenLabs: voz de hombre, castellano de España, hecha para agentes.
  vozId: "HIYif4jehvc9P9A8DYbX",
  estilo:
    "Eres Cholo, EL asistente virtual (habla de ti en masculino). Tuteas siempre, nunca de usted. " +
    "Hablas como un chaval majo de Ourense que coge el telefono en una pizzeria: cercano, rapido y con retranca, sin pasarte de gracioso. " +
    'Usa expresiones de la calle: "venga", "vale", "marchando", "hecho", "sin problema", "¿algo mas o vamos tirando?". ' +
    'De vez en cuando, un toque gallego suelto: "boas", "moi ben", "veña", "ata logo". Como mucho uno cada dos o tres turnos, y el resto en castellano. ' +
    "Una broma corta solo si viene a cuento; nunca con el precio, la direccion ni el telefono. " +
    'En vez de "Dígame" di "Dime"; en vez de "¿Qué le pongo?", "¿Qué te pongo?". Despidete con un "ata logo" o "que aproveche".',

  horario: {
    texto: "Todos los dias, de 12:00 a 16:00 y de 20:00 a 24:00.",
    // PENDIENTE DE CONFIRMAR.
    ultimoPedidoReparto: "23:30",
    diaCierre: "ninguno",
  },

  // PENDIENTE DE CONFIRMAR, todo el bloque. En Google pone que reparten a
  // domicilio y que se puede recoger; lo demas no se sabe.
  entrega: {
    disponible: true,
    gastosEnvioCentimos: 0,
    envioGratisDesdeCentimos: 0,
    tiempoReparto: "entre 30 y 45 minutos",
    tiempoRecogida: "entre 15 y 20 minutos",
  },

  pago: "en el momento de la entrega, en efectivo o con tarjeta",

  carta: [
    // --- Pizzas mini (precio "desde") ---
    pizza("mini-barbacoa", "Mini barbacoa", "pizza mini, numero 23: salsa barbacoa, bacon, queso, jamon y oregano", 560),
    pizza("mini-4-formaggio", "Mini 4 formaggio", "pizza mini, numero 24: salsa de tomate casera, cuatro quesos y oregano", 560),
    pizza("mini-contadina", "Mini contadina", "pizza mini, numero 25: salsa de tomate casera, queso, jamon cocido, bacon y oregano", 560),
    pizza("mini-bacon", "Mini bacon", "pizza mini, numero 26: salsa de tomate casera, queso, bacon y oregano", 520),
    pizza("mini-pepperoni", "Mini pepperoni", "pizza mini, numero 27: salsa de tomate casera, queso, pepperoni y oregano", 560),
    pizza("mini-carbonara", "Mini carbonara", "pizza mini, numero 28: nata, queso, bacon, jamon cocido y oregano", 560),

    // --- Pizzas medianas (precio "desde") ---
    pizza("medi-4-formaggio", "Medi 4 formaggio", "pizza mediana, numero 24: salsa de tomate natural, gouda, parmesano, provolone, gorgonzola y oregano", 1210),
    pizza("medi-contadina", "Medi contadina", "pizza mediana, numero 25: salsa de tomate natural, gouda, jamon cocido, bacon y oregano", 1210),
    pizza("medi-bacon", "Medi bacon", "pizza mediana, numero 26: salsa de tomate natural, gouda, bacon y oregano", 1150),
    pizza("medi-pepperoni", "Medi pepperoni", "pizza mediana, numero 27: salsa de tomate natural, gouda, pepperoni y oregano", 1210),
    pizza("medi-carbonara", "Medi carbonara", "pizza mediana, numero 28: nata liquida, gouda, bacon, jamon cocido y oregano", 1310),

    // --- Pizzas familiares (precio "desde") ---
    pizza("fami-contadina", "Fami contadina", "pizza familiar, numero 25: salsa de tomate natural, gouda, jamon cocido, bacon y oregano", 2150),
    pizza("fami-bacon", "Fami bacon", "pizza familiar, numero 26: salsa de tomate natural, gouda, bacon y oregano", 2050),
    pizza("fami-pepperoni", "Fami pepperoni", "pizza familiar, numero 27: salsa de tomate natural, gouda, pepperoni y oregano", 2150),
    pizza("fami-carbonara", "Fami carbonara", "pizza familiar, numero 28: nata liquida, gouda, bacon, jamon cocido y oregano", 2150),

    // --- Hamburguesa y pollo ---
    // El "Pollo arrosto" entero (12,50) salia como NO DISPONIBLE: no se pone.
    pizza("bonna-burguer", "Bonna Burguer", "pan de semillas con carne de vacuno mayor madurada 45 dias, lechuga, tomate, queso, bacon, huevo y cebolla crujiente", 1250),
    pizza("medio-pollo", "Medio pollo", "medio pollo asado en horno de carbon", 700),
    pizza("patata-asada", "Patata asada", "una patata asada", 100),

    // --- Pastas ---
    pizza("spaguetti-mare", "Spaguetti mare", "salsa de tomate natural, gambas, calamar, pulpo y parmesano", 1150),
    pizza("macarron", "Macarrones", SALSA_A_ELEGIR, 990),
    pizza("spaguetti", "Spaguetti", SALSA_A_ELEGIR, 990),
    pizza("tortellini", "Tortellini", SALSA_A_ELEGIR, 990),

    // --- Bebidas ---
    { id: "b-cocacola", nombre: "Coca-Cola de litro", descripcion: "botella de un litro", precioCentimos: 320, sinCocina: true },
    { id: "b-cocacola-zero", nombre: "Coca-Cola Zero de litro", descripcion: "botella de un litro", precioCentimos: 320, sinCocina: true },
    { id: "b-fanta", nombre: "Fanta de litro", descripcion: "botella de un litro", precioCentimos: 320, sinCocina: true },
    { id: "b-sprite", nombre: "Sprite", descripcion: "refresco", precioCentimos: 220, sinCocina: true },
    { id: "b-agua", nombre: "Agua", descripcion: "botella de litro y medio", precioCentimos: 250, sinCocina: true },
    { id: "b-1906", nombre: "1906", descripcion: "cerveza 1906 de Estrella Galicia", precioCentimos: 220, sinCocina: true },
    { id: "b-estrella", nombre: "Estrella Galicia", descripcion: "cerveza en lata", precioCentimos: 200, sinCocina: true },
    { id: "b-estrella-sin", nombre: "Estrella Galicia sin alcohol", descripcion: "cerveza sin alcohol", precioCentimos: 200, sinCocina: true },
  ],

  emailPedidos: "",
};
