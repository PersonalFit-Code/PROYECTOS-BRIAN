"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { NEGOCIO } from "@/data/negocio";

/**
 * Botón flotante de WhatsApp, abajo a la derecha y por encima de la cinta de la demo. Es el
 * objetivo de la web: que le pidan presupuesto por ahí. El icono se despliega a texto al pasar el
 * ratón o al enfocarlo con el teclado. En la portada no sale: allí WhatsApp ya está arriba y en cada
 * panel, y el botón flotante taparía los botones de los paneles.
 */
export default function BotonWhatsApp() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <a
      href={NEGOCIO.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-3 bottom-[calc(var(--cinta-h)+0.75rem+env(safe-area-inset-bottom))] z-50 inline-flex h-14 min-w-14 items-center justify-center rounded-full bg-marca-oscuro px-4 text-white shadow-[0_14px_30px_-12px_rgba(14,59,82,0.6)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-marino sm:right-6"
    >
      <MessageCircle aria-hidden className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden text-[14px] font-semibold whitespace-nowrap opacity-0 transition-all duration-300 group-hover:ml-2.5 group-hover:max-w-48 group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:max-w-48 group-focus-visible:opacity-100">
        Pide presupuesto
      </span>
      <span className="sr-only"> por WhatsApp</span>
    </a>
  );
}
