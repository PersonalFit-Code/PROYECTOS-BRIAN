"use client";

import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import Boton, { type BotonProps } from "@/components/ui/Boton";
import { enlaceWhatsApp } from "@/data/negocio";
import type { Bi } from "@/i18n/T";
import { useIdioma } from "@/i18n/useIdioma";

/**
 * Enlaces a WhatsApp con el mensaje ya escrito EN EL IDIOMA ELEGIDO. Son componentes de cliente
 * porque el idioma se decide en el navegador. Abren otra pestaña; no envían nada a ningún servidor.
 */
export function EnlaceWA({ mensaje, className, children, ...resto }: { mensaje: Bi; className?: string; children: ReactNode; "data-wa"?: string }) {
  const idioma = useIdioma();
  return (
    <a href={enlaceWhatsApp(mensaje[idioma])} target="_blank" rel="noopener noreferrer" className={className} {...resto}>
      {children}
    </a>
  );
}

/** El botón de la casa, apuntando a WhatsApp. */
export function BotonWA({ mensaje, children, variant, size, className }: { mensaje: Bi; children: ReactNode } & Pick<BotonProps, "variant" | "size" | "className">) {
  const idioma = useIdioma();
  return (
    <Boton href={enlaceWhatsApp(mensaje[idioma])} target="_blank" variant={variant} size={size} className={className} icon={<MessageCircle aria-hidden />}>
      {children}
    </Boton>
  );
}
