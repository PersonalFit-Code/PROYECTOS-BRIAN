"use client";

import { ponerIdioma, useIdioma } from "@/i18n/useIdioma";
import type { Idioma } from "@/i18n/T";
import { cn } from "@/lib/utils";

/** Bandera de España: rojo, amarillo y rojo (franja central doble). Sin escudo. */
function BanderaES() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden className="h-full w-full">
      <rect width="30" height="20" fill="#AA151B" />
      <rect y="5" width="30" height="10" fill="#F1BF00" />
    </svg>
  );
}

/** Bandera de Galicia: blanca con la banda azul en diagonal. Sin escudo. */
function BanderaGL() {
  return (
    <svg viewBox="0 0 30 20" aria-hidden className="h-full w-full">
      <rect width="30" height="20" fill="#fff" />
      <path d="M0 0h5.5L30 15.6V20h-5.5L0 4.4z" fill="#0099CC" />
    </svg>
  );
}

const IDIOMAS: { id: Idioma; nombre: string; Bandera: () => React.JSX.Element }[] = [
  { id: "es", nombre: "Castellano", Bandera: BanderaES },
  { id: "gl", nombre: "Galego", Bandera: BanderaGL },
];

/**
 * Selector de idioma con banderas. El elegido se guarda en el navegador y cambia el `lang` del
 * documento. La bandera no elegida va apagada; el nombre del idioma lo lee el lector de pantalla.
 */
export default function SelectorIdioma({ sobreFoto = false }: { sobreFoto?: boolean }) {
  const idioma = useIdioma();
  return (
    <div role="group" aria-label="Idioma" className={cn("selector-idioma inline-flex shrink-0 items-center gap-0.5 rounded-full p-0.5", sobreFoto ? "cristal-fino" : "border border-marino/25 bg-white/60")}>
      {IDIOMAS.map(({ id, nombre, Bandera }) => {
        const activo = idioma === id;
        return (
          <button
            key={id}
            type="button"
            lang={id}
            title={nombre}
            aria-pressed={activo}
            onClick={() => ponerIdioma(id)}
            className={cn(
              "inline-flex size-8 items-center justify-center rounded-full transition-[opacity,box-shadow,filter]",
              activo ? (sobreFoto ? "bg-white/20" : "bg-niebla") : "opacity-55 grayscale-[40%] hover:opacity-100 hover:grayscale-0",
            )}
          >
            <span className={cn("block h-3.5 w-5 overflow-hidden rounded-[2px]", sobreFoto ? "ring-1 ring-white/50" : "ring-1 ring-marino/20")}>
              <Bandera />
            </span>
            <span className="sr-only">{nombre}</span>
          </button>
        );
      })}
    </div>
  );
}
