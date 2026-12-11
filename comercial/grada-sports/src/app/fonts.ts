import { Inter_Tight } from "next/font/google";

/* Inter Tight en toda la web, con los cuatro grosores que se usan: 400 (texto), 500 (etiquetas,
   menú y botones), 800 (subtítulos) y 900 (titulares). next/font la descarga de Google Fonts al
   compilar y la sirve desde la propia web: en el navegador no se pide nada a Google, así que la
   política de seguridad puede seguir cerrada a `'self'`. */
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "800", "900"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const fontVariables = interTight.variable;
