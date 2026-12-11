import { Montserrat } from "next/font/google";

/* Montserrat es la letra que Grada Sports ya usa (cursiva negrita en los titulares). Es variable:
   un archivo por estilo cubre todos los pesos. next/font la descarga al compilar y la sirve desde
   la propia web (autoalojada): en el navegador no se pide nada a Google. */
const montserrat = Montserrat({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

export const fontVariables = montserrat.variable;
