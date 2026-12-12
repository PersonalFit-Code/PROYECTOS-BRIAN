"use client";

import { ponerIdioma, useIdioma } from "@/i18n/useIdioma";
import type { Idioma } from "@/i18n/T";
import { cn } from "@/lib/utils";

const IDIOMAS: { id: Idioma; corto: string; nombre: string }[] = [
  { id: "es", corto: "ES", nombre: "Castellano" },
  { id: "gl", corto: "GL", nombre: "Galego" },
];

/**
 * Selector de idioma: dos botones siempre a la vista. El elegido se guarda en el navegador y
 * cambia el `lang` del documento. `sobreFoto` lo pinta en cristal oscuro (portada).
 */
export default function SelectorIdioma({ sobreFoto = false }: { sobreFoto?: boolean }) {
  const idioma = useIdioma();
  return (
    <div role="group" aria-label={idioma === "gl" ? "Idioma" : "Idioma"} className={cn("selector-idioma inline-flex shrink-0 overflow-hidden", sobreFoto ? "cristal" : "border border-marino bg-white")}>
      {IDIOMAS.map((i) => {
        const activo = idioma === i.id;
        return (
          <button
            key={i.id}
            type="button"
            lang={i.id}
            aria-pressed={activo}
            onClick={() => ponerIdioma(i.id)}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-[13px] font-medium tracking-[0.06em] transition-colors",
              sobreFoto ? (activo ? "bg-white text-marino" : "text-white hover:bg-white/20") : activo ? "bg-marino text-white" : "text-marino hover:bg-niebla",
            )}
          >
            <span aria-hidden>{i.corto}</span>
            <span className="sr-only">{i.nombre}</span>
          </button>
        );
      })}
    </div>
  );
}
