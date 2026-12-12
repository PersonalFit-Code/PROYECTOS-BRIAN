"use client";

import { useMemo, useState } from "react";
import TarjetaProducto from "./TarjetaProducto";
import type { Grupo, Producto } from "@/data/catalogo";
import { useHash } from "@/hooks/useHash";
import T, { bi } from "@/i18n/T";
import { useIdioma } from "@/i18n/useIdioma";
import { cn } from "@/lib/utils";

const TXT = {
  filtrar: bi("Filtrar por grupo", "Filtrar por grupo"),
  todos: bi("Todos", "Todos"),
  tambien: bi("También en el catálogo completo:", "Tamén no catálogo completo:"),
  enDemo: bi("en esta demo. El catálogo completo de la sección tiene", "nesta demo. O catálogo completo da sección ten"),
};

/**
 * Rejilla de una sección con filtro por grupo. Todo en el navegador. Solo salen como botón los
 * grupos que tienen algún producto en la selección de la demo; los demás se listan debajo como
 * texto, para que se vea todo lo que abarca el catálogo real.
 */
export default function Catalogo({ productos, grupos, total }: { productos: Producto[]; grupos: Grupo[]; total: number }) {
  /* Desde la portada se llega con el grupo en la dirección (`#grupo-cardio`): se abre ya filtrado.
     En cuanto la persona pulsa un filtro, manda lo que ha pulsado. */
  const hash = useHash();
  const idioma = useIdioma();
  const delEnlace = hash.startsWith("grupo-") ? hash.slice(6) : null;
  const [elegido, setGrupo] = useState<string | null | undefined>(undefined);
  const pedido = elegido !== undefined ? elegido : delEnlace;
  const grupo = pedido && grupos.some((g) => g.slug === pedido && g.enDemo) ? pedido : null;
  const visibles = useMemo(() => (grupo ? productos.filter((p) => p.grupo === grupo) : productos), [productos, grupo]);
  const conProducto = grupos.filter((g) => g.enDemo);
  const sinProducto = grupos.filter((g) => !g.enDemo);

  const boton = (activo: boolean) =>
    cn(
      "inline-flex min-h-12 shrink-0 items-center border px-4 text-[14px] font-semibold whitespace-nowrap transition-colors lg:w-full lg:whitespace-normal",
      activo ? "border-marino bg-marino text-white" : "border-linea bg-white text-marino hover:border-marino",
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside aria-label="Filtros" className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
        <fieldset className="min-w-0">
          <legend className="etiqueta text-gris">
            <T t={TXT.filtrar} />
          </legend>
          <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            <button type="button" aria-pressed={grupo === null} onClick={() => setGrupo(null)} className={boton(grupo === null)}>
              <T t={TXT.todos} />
            </button>
            {conProducto.map((g) => (
              <button key={g.slug} type="button" aria-pressed={grupo === g.slug} onClick={() => setGrupo(g.slug)} className={boton(grupo === g.slug)}>
                {g.nombre}
              </button>
            ))}
          </div>
        </fieldset>
        {sinProducto.length > 0 ? (
          <p className="mt-5 text-[13px] leading-relaxed text-gris">
            <T t={TXT.tambien} /> {sinProducto.map((g) => g.nombre).join(", ")}.
          </p>
        ) : null}
      </aside>

      <div>
        <p className="border-b border-linea pb-4 text-[14px] text-gris" aria-live="polite">
          <strong className="text-marino">{visibles.length}</strong> {idioma === "gl" ? (visibles.length === 1 ? "produto" : "produtos") : visibles.length === 1 ? "producto" : "productos"} <T t={TXT.enDemo} /> {total.toLocaleString("es-ES")}.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
          {visibles.map((p) => (
            <li key={p.slug} className="flex">
              <TarjetaProducto producto={p} className="w-full" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
