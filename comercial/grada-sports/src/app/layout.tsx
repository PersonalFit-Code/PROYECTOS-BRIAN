import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { fontVariables } from "./fonts";
import Header from "@/components/layout/Header";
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
    /* `data-reveal-armed` lo pone el script de abajo antes del primer pintado: de ahí el aviso. */
    <html lang="es" className={fontVariables} suppressHydrationWarning>
      <head>
        {/*
          Red de seguridad de los revelados: el ocultado solo se arma con este atributo; si en
          2,6 s nadie monta `useReveal`, se quita y todo se ve sin animación.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var r=document.documentElement;r.setAttribute("data-reveal-armed","");' +
              'window.__asRevealWatchdog=window.setTimeout(function(){r.removeAttribute("data-reveal-armed");' +
              "delete window.__asRevealWatchdog},2600)}catch(e){}",
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[100] focus-visible:bg-marino focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-white"
        >
          Saltar al contenido
        </a>
        <div id="app-shell">
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </div>
        <BotonWhatsApp />
        <CintaDemo />
      </body>
    </html>
  );
}
