"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TarjetaProducto from "@/components/tienda/TarjetaProducto";
import type { Producto } from "@/data/catalogo";

/**
 * Fila de productos que se desliza: titular a la izquierda, «Ver todo» subrayado y dos flechas a
 * la derecha. En el móvil se arrastra con el dedo (scroll-snap).
 */
export default function Carrusel({ titulo, verTodo, productos }: { titulo: string; verTodo?: string; productos: Producto[] }) {
  const pista = useRef<HTMLUListElement>(null);
  const mover = (dir: 1 | -1) => {
    const el = pista.current;
    if (!el) return;
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reducido ? "auto" : "smooth" });
  };
  const flecha = "grid size-12 place-items-center border border-linea text-marino transition-colors hover:bg-niebla";
  return (
    <section className="py-12 sm:py-16" aria-label={titulo}>
      <div className="container-page flex items-end justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="titular text-[28px] sm:text-[36px]">{titulo}</h2>
          {verTodo ? (
            <Link href={verTodo} className="inline-flex min-h-11 items-center text-[14px] font-semibold text-marca-oscuro underline underline-offset-4 hover:text-marino">
              Ver todo
            </Link>
          ) : null}
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => mover(-1)} aria-label="Anteriores" className={flecha}>
            <ChevronLeft aria-hidden className="size-5" strokeWidth={2} />
          </button>
          <button type="button" onClick={() => mover(1)} aria-label="Siguientes" className={flecha}>
            <ChevronRight aria-hidden className="size-5" strokeWidth={2} />
          </button>
        </div>
      </div>
      <ul ref={pista} tabIndex={0} aria-label={`${titulo}: lista de productos`} className="no-scrollbar container-page mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto motion-safe:scroll-smooth sm:scroll-px-6 lg:scroll-px-10">
        {productos.map((p) => (
          <li key={p.slug} className="flex w-[62%] shrink-0 snap-start sm:w-[34%] lg:w-[calc((100%-4*0.75rem)/5)]">
            <TarjetaProducto producto={p} className="w-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
