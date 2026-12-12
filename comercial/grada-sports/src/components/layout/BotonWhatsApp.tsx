"use client";

import { MessageCircle } from "lucide-react";
import { NEGOCIO, enlaceWhatsApp } from "@/data/negocio";
import T, { bi } from "@/i18n/T";
import { useIdioma } from "@/i18n/useIdioma";

const TXT = { pide: bi("Pide presupuesto", "Pide orzamento"), por: bi(" por WhatsApp", " por WhatsApp") };

/**
 * EL contacto de la web: un solo botón flotante de WhatsApp, abajo a la derecha, en todas las
 * páginas (también en la portada) y por encima de la cinta de la demo. El icono se despliega a
 * texto al pasar el ratón o al enfocarlo con el teclado.
 */
export default function BotonWhatsApp() {
  const idioma = useIdioma();
  return (
    <a
      href={enlaceWhatsApp(NEGOCIO.mensajeGeneral[idioma])}
      target="_blank"
      rel="noopener noreferrer"
      data-wa-flotante
      className="group cristal-marca fixed right-3 bottom-[calc(var(--cinta-h)+0.75rem+env(safe-area-inset-bottom))] z-50 inline-flex h-14 min-w-14 items-center justify-center rounded-full px-4 text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 focus-visible:outline-white sm:right-6"
    >
      <MessageCircle aria-hidden className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden text-[14px] font-semibold whitespace-nowrap opacity-0 transition-all duration-300 group-hover:ml-2.5 group-hover:max-w-48 group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:max-w-48 group-focus-visible:opacity-100">
        <T t={TXT.pide} />
      </span>
      <span className="sr-only">
        <T t={TXT.por} />
      </span>
    </a>
  );
}
