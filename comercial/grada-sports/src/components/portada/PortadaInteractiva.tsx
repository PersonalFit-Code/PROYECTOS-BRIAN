"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { animate, motion, stagger, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import Boton from "@/components/ui/Boton";
import { NEGOCIO } from "@/data/negocio";
import { ponerHash, useHash, useHidratado } from "@/hooks/useHash";
import { cn } from "@/lib/utils";

/** Lo que necesita la portada de cada panel. El `cuerpo` llega ya pintado desde el servidor. */
export interface PanelPortada {
  id: string;
  boton: string;
  icono: ReactNode;
  etiqueta: string;
  titulo: string;
  cuerpo: ReactNode;
  cta: { texto: string; href: string };
  secundario?: { texto: string; href: string };
}

const SUAVE = [0.16, 1, 0.3, 1] as const;

/**
 * La primera pantalla de la portada: botones arriba, logotipo en el centro y un panel por botón.
 *
 * CÓMO FUNCIONA
 *  · El panel abierto es el que dice la dirección: `/#box`, `/#catalogo`… Así se puede enlazar
 *    desde cualquier página y el botón de recargar no pierde el sitio.
 *  · Los cuatro paneles están SIEMPRE en el HTML (los pinta el servidor). Aquí solo se decide cuál
 *    se ve. Sin JavaScript se ven todos, uno debajo de otro (reglas `.portada` de globals.css).
 *  · Teclado: Escape cierra. Al abrir, el foco va al titular del panel; al cerrar, vuelve al botón.
 *  · Con «reducir movimiento» no hay desplazamientos: solo un fundido corto.
 */
export default function PortadaInteractiva({ paneles, logotipo, lema }: { paneles: PanelPortada[]; logotipo: ReactNode; lema: string }) {
  const hash = useHash();
  const hidratado = useHidratado();
  const reducido = useReducedMotion() ?? false;
  const abierto = paneles.find((p) => p.id === hash)?.id ?? null;

  /* A dónde tiene que ir el foco tras el cambio, y cuál fue el último panel abierto. */
  const foco = useRef<"panel" | "boton" | null>(null);
  const ultimo = useRef<string | null>(null);

  const abrir = useCallback((id: string) => {
    foco.current = "panel";
    ponerHash(id);
  }, []);
  const cerrar = useCallback(() => {
    foco.current = "boton";
    ponerHash("");
  }, []);

  useEffect(() => {
    if (abierto) {
      const panel = document.getElementById(abierto);
      if (panel) {
        /* Los botones solo están arriba del todo: el panel se abre con la página en su sitio. */
        if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
        if (reducido) {
          animate(panel, { opacity: [0, 1] }, { duration: 0.15 });
        } else {
          animate(panel, { opacity: [0, 1], y: [32, 0] }, { duration: 0.5, ease: SUAVE });
          const piezas = panel.querySelectorAll("[data-entra]");
          if (piezas.length > 0) animate(piezas, { opacity: [0, 1], y: [14, 0] }, { duration: 0.45, ease: SUAVE, delay: stagger(0.035, { startDelay: 0.12 }) });
        }
        if (foco.current === "panel") document.getElementById(`${abierto}-titulo`)?.focus({ preventScroll: true });
      }
      ultimo.current = abierto;
    } else if (foco.current === "boton" && ultimo.current) {
      document.getElementById(`boton-${ultimo.current}`)?.focus({ preventScroll: true });
    }
    foco.current = null;
  }, [abierto, reducido]);

  useEffect(() => {
    if (!abierto) return;
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
    };
    document.addEventListener("keydown", alPulsar);
    return () => document.removeEventListener("keydown", alPulsar);
  }, [abierto, cerrar]);

  const contacto = "inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] text-white uppercase underline-offset-4 hover:underline";

  return (
    <section className="portada" data-hidratada={hidratado ? "" : undefined} aria-label="Inicio">
      {/* Foto de fondo, desenfocada y con velo marino: es lo que se ve a través del cristal de los botones. */}
      <div className="portada-fondo" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/escenas/hero1.webp" alt="" width={800} height={533} fetchPriority="high" decoding="async" />
      </div>
      <div className="container-page flex flex-col gap-x-6 gap-y-1 pt-1 pb-2 lg:flex-row-reverse lg:items-center lg:py-4">
        {/* Contacto, discreto: a la derecha en pantallas anchas y en una línea arriba en el móvil. */}
        <div className="flex shrink-0 items-center justify-between gap-5 lg:justify-end">
          <a href={NEGOCIO.telefono.tel} className={contacto}>
            <Phone aria-hidden className="size-4" /> {NEGOCIO.telefono.display}
          </a>
          <a href={NEGOCIO.whatsapp} target="_blank" rel="noopener noreferrer" className={contacto}>
            <MessageCircle aria-hidden className="size-4" /> WhatsApp
          </a>
        </div>

        {/* Los cuatro botones. No son un menú: cada uno abre su panel en esta misma pantalla. */}
        <div role="group" aria-label="¿Qué necesitas?" className="grid flex-1 grid-cols-2 gap-2 lg:grid-cols-4">
          {paneles.map((p) => {
            const activo = abierto === p.id;
            return (
              <button
                key={p.id}
                id={`boton-${p.id}`}
                type="button"
                aria-expanded={activo}
                aria-controls={p.id}
                onClick={() => (activo ? cerrar() : abrir(p.id))}
                className={cn(
                  "portada-boton flex min-h-14 items-center justify-center gap-2 px-2 text-center text-[13px] leading-tight font-medium tracking-[0.06em] uppercase transition-colors duration-200 sm:text-[14px] lg:min-h-16 lg:gap-2.5",
                  activo ? "cristal-activo" : "cristal",
                )}
              >
                <span className={cn("shrink-0 [&>svg]:size-5", activo ? "text-marca" : "text-cielo")}>{p.icono}</span>
                {p.boton}
              </button>
            );
          })}
        </div>
      </div>

      <div className="portada-centro">
        {/* El logotipo, a todo el ancho. Se encoge y se apaga cuando se abre un panel. */}
        <motion.div
          className="portada-logo"
          initial={false}
          animate={abierto ? { opacity: 0, scale: reducido ? 1 : 0.9 } : { opacity: 1, scale: 1 }}
          transition={reducido ? { duration: 0.15 } : { duration: 0.45, ease: SUAVE }}
        >
          <h1 className="flex flex-col items-center text-center text-white">
            {logotipo}
            <span className="sr-only">Grada Sports: </span>
            <span className="portada-lema block font-medium tracking-[0.06em] text-white uppercase">{lema}</span>
          </h1>
          <p className="portada-pista mt-3 text-center text-white/85">Elige arriba qué necesitas.</p>
        </motion.div>

        {paneles.map((p) => (
          <section key={p.id} id={p.id} aria-labelledby={`${p.id}-titulo`} data-abierto={abierto === p.id ? "" : undefined} className="portada-panel">
            <div className="portada-hoja portada-cuerpo h-full overflow-y-auto overscroll-contain">
             <div className="flex min-h-full flex-col">
              {/* Cabecera y pie de cristal: se quedan fijos y el contenido pasa por debajo. */}
              <header className="cristal-claro sticky top-0 z-10 border-b">
               <div className="container-page flex items-start justify-between gap-4 pt-3 pb-3 sm:pt-4">
                <div className="min-w-0">
                  <p className="etiqueta text-marca-oscuro">{p.etiqueta}</p>
                  <h2 id={`${p.id}-titulo`} tabIndex={-1} className="titular mt-1 text-[clamp(1.45rem,3.2vw,2.6rem)]">
                    {p.titulo}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={cerrar}
                  className="portada-cerrar cristal-claro inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[13px] font-medium tracking-[0.06em] text-marino uppercase transition-colors hover:bg-marino hover:text-white"
                >
                  <X aria-hidden className="size-4" /> Cerrar
                </button>
               </div>
              </header>

              <div className="flex-1">
                <div className="container-page pt-4 pb-5">{p.cuerpo}</div>
              </div>

              <footer className="cristal-claro sticky bottom-0 z-10 border-t">
                <div className="container-page flex flex-col gap-x-6 gap-y-1 py-2.5 sm:flex-row sm:items-center sm:py-3">
                  <Boton href={p.cta.href} target="_blank" icon={<MessageCircle aria-hidden />} className="w-full sm:w-auto">
                    {p.cta.texto}
                  </Boton>
                  {p.secundario ? (
                    <Link
                      href={p.secundario.href}
                      className="inline-flex min-h-11 items-center justify-center text-[13px] font-medium tracking-[0.06em] text-marino uppercase underline decoration-gris-claro underline-offset-[6px] hover:decoration-marino"
                    >
                      {p.secundario.texto}
                    </Link>
                  ) : null}
                  <span className="ml-auto hidden text-[13px] text-gris lg:block">{NEGOCIO.condiciones}</span>
                </div>
              </footer>
             </div>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
