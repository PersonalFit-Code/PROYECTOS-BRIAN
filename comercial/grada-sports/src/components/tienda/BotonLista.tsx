"use client";

import { Check, Plus } from "lucide-react";
import T, { bi } from "@/i18n/T";
import { alternarEnLista, useLista, type ProductoLista } from "@/lib/lista";
import { cn } from "@/lib/utils";

const TXT = {
  anadir: bi("Añadir a mi lista", "Engadir á miña lista"),
  dentro: bi("En mi lista", "Na miña lista"),
};

/**
 * Marca o desmarca un producto en la lista de presupuesto. `aria-pressed` dice al lector de
 * pantalla si ya está dentro. `grande` es la versión de la ficha de producto.
 */
export default function BotonLista({ producto, grande = false, className }: { producto: ProductoLista; grande?: boolean; className?: string }) {
  const dentro = useLista().some((p) => p.id === producto.id);
  return (
    <button
      type="button"
      data-lista-alternar
      aria-pressed={dentro}
      onClick={() => alternarEnLista({ id: producto.id, nombre: producto.nombre, slug: producto.slug })}
      className={cn(
        "inline-flex items-center justify-center gap-2 border text-center leading-tight font-medium tracking-[0.06em] uppercase transition-colors",
        grande ? "min-h-12 rounded-full px-6 py-2.5 text-[13px]" : "min-h-9 rounded-full px-3 py-1 text-[11px]",
        dentro ? "border-marino bg-marino text-white" : "border-marino/25 bg-white text-marino hover:border-marino",
        className,
      )}
    >
      {dentro ? <Check aria-hidden className="size-3.5 shrink-0" /> : <Plus aria-hidden className="size-3.5 shrink-0" />}
      <span>
        <T t={dentro ? TXT.dentro : TXT.anadir} />
        <span className="sr-only">: {producto.nombre}</span>
      </span>
    </button>
  );
}
