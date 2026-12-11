import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { fontVariables } from "./fonts";
import Cabecera from "@/components/layout/Cabecera";
import Footer from "@/components/layout/Footer";
import BotonWhatsApp from "@/components/layout/BotonWhatsApp";
import CintaDemo from "@/components/layout/CintaDemo";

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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    /* `data-js` lo pone el script de abajo antes del primer pintado: de ahí el aviso. */
    <html lang="es" className={fontVariables} suppressHydrationWarning>
      <head>
        {/*
          Avisa al CSS de que hay JavaScript. Sin él, la portada enseña los cuatro paneles uno
          debajo de otro, para que el contenido se pueda leer igual.
        */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.setAttribute("data-js","")' }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[100] focus-visible:bg-marino focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-white"
        >
          Saltar al contenido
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
