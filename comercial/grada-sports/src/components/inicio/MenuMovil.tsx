"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { ICONO_APARTADO } from "@/components/apartado/iconos";
import SelectorIdioma from "@/components/layout/SelectorIdioma";
import { APARTADOS } from "@/data/apartados";
import T, { bi } from "@/i18n/T";

const TXT = {
  menu: bi("Menú", "Menú"),
  cerrar: bi("Cerrar", "Pechar"),
  titulo: bi("¿Qué necesitas?", "Que precisas?"),
  idioma: bi("Idioma", "Idioma"),
};

/**
 * Menú de la portada en el MÓVIL (por debajo de 768 px; en pantallas anchas se ven los botones).
 * Un botón «Menú» abre una hoja de cristal a pantalla completa con los cuatro apartados en grande,
 * numerados, y el idioma abajo. Es un popover nativo: Escape y tocar fuera lo cierran solos y el
 * foco vuelve al botón. Aquí solo se copia el estado a `aria-expanded`.
 */
export default function MenuMovil() {
  const hoja = useRef<HTMLDivElement>(null);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const el = hoja.current;
    if (!el) return;
    const alCambiar = (e: Event) => setAbierto((e as ToggleEvent).newState === "open");
    el.addEventListener("toggle", alCambiar);
    return () => el.removeEventListener("toggle", alCambiar);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        popoverTarget="menu-movil"
        aria-controls="menu-movil"
        aria-expanded={abierto}
        className="cristal-fino inline-flex h-9 items-center gap-2 px-4 text-[11px] font-medium tracking-[0.16em] uppercase"
      >
        <Menu aria-hidden className="size-4" strokeWidth={1.5} />
        <T t={TXT.menu} />
      </button>

      <div ref={hoja} id="menu-movil" popover="auto" aria-label="Menú" className="menu-movil">
        <div className="flex min-h-full flex-col px-5 pt-4 pb-[calc(var(--cinta-h)+1.5rem)]">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-medium tracking-[0.16em] text-cielo uppercase">
              <T t={TXT.titulo} />
            </p>
            <button
              type="button"
              popoverTarget="menu-movil"
              popoverTargetAction="hide"
              className="cristal-fino inline-flex h-9 items-center gap-1.5 px-4 text-[11px] font-medium tracking-[0.16em] uppercase"
            >
              <X aria-hidden className="size-4" strokeWidth={1.5} />
              <T t={TXT.cerrar} />
            </button>
          </div>

          <ul className="mt-8 flex flex-1 flex-col justify-center">
            {APARTADOS.map((a, i) => {
              const Icono = ICONO_APARTADO[a.id];
              return (
                <li key={a.id} className="menu-movil-item border-b border-white/15 first:border-t" style={{ "--i": i } as React.CSSProperties}>
                  <Link href={a.ruta} onClick={() => hoja.current?.hidePopover()} className="group flex items-center gap-4 py-5">
                    <span className="cifras w-6 shrink-0 text-[12px] font-medium tracking-[0.1em] text-cielo">0{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="titular block text-[30px] leading-none text-white">
                        <T t={a.nombre} />
                      </span>
                      <span className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium tracking-[0.08em] text-white/75 uppercase">
                        <Icono aria-hidden className="size-3.5 shrink-0 text-cielo" strokeWidth={1.5} />
                        <T t={a.etiqueta} />
                      </span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-white/70 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="menu-movil-item mt-8 flex items-center justify-between" style={{ "--i": 4 } as React.CSSProperties}>
            <span className="text-[11px] font-medium tracking-[0.16em] text-white/75 uppercase">
              <T t={TXT.idioma} />
            </span>
            <SelectorIdioma sobreFoto />
          </div>
        </div>
      </div>
    </div>
  );
}
