import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { fontVariables } from "./fonts";
import Cabecera from "@/components/layout/Cabecera";
import Footer from "@/components/layout/Footer";
import BotonWhatsApp from "@/components/layout/BotonWhatsApp";
import CintaDemo from "@/components/layout/CintaDemo";
import T, { bi } from "@/i18n/T";

export const metadata: Metadata = {
  metadataBase: new URL("https://grada-sports-demo.vercel.app"),
  title: { default: "Material e instalaciones deportivas en Galicia · Grada Sports", template: "%s · Grada Sports" },
  description:
    "Equipamos gimnasios, boxes, clubes, colegios y ayuntamientos en Galicia. Material y montaje con un solo interlocutor. Pide presupuesto por WhatsApp.",
  /* Lo que sale al compartir el enlace por WhatsApp: título, descripción e imagen. */
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Grada Sports",
    title: "Material e instalaciones deportivas en Galicia · Grada Sports",
    description:
      "Equipamos gimnasios, boxes, clubes, colegios y ayuntamientos en Galicia. Material y montaje con un solo interlocutor.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Grada Sports" }],
  },
  /* Es una demo para enseñar: fuera de los buscadores. */
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e3b52" };

/*
 * Dos cosas que tienen que estar decididas ANTES del primer pintado, para que nada parpadee:
 *  · Idioma: el de `?lang=gl` (o `es`) si viene en la dirección; si no, el guardado. Cambia `lang`.
 *  · `data-intro`: enciende la animación del logotipo, solo en la portada, solo la primera vez de la
 *    sesión y nunca con «reducir movimiento».
 */
const ANTES_DE_PINTAR = `(function(){var d=document.documentElement;try{var q=new URLSearchParams(location.search).get("lang");var v=q==="gl"||q==="es";if(v)localStorage.setItem("grada:idioma",q);var i=v?q:localStorage.getItem("grada:idioma");if(i==="gl")d.lang="gl";if(location.pathname==="/"&&!sessionStorage.getItem("grada:intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.setAttribute("data-intro","")}catch(e){}})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    /* `lang` y `data-intro` los toca el script de abajo antes de que React arranque: de ahí el aviso. */
    <html lang="es" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTES_DE_PINTAR }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[100] focus-visible:bg-marino focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-white"
        >
          <T t={bi("Saltar al contenido", "Saltar ao contido")} />
        </a>
        <div id="app-shell">
          <Cabecera />
          <main id="main">{children}</main>
          <Footer />
        </div>
        <BotonWhatsApp />
        <CintaDemo />
      </body>
    </html>
  );
}
