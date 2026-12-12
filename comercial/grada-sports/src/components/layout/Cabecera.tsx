"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Home, Menu } from "lucide-react";
import { ICONO_APARTADO } from "@/components/apartado/iconos";
import SelectorIdioma from "@/components/layout/SelectorIdioma";
import ListaPresupuesto from "@/components/tienda/ListaPresupuesto";
import Logotipo from "@/components/ui/Logotipo";
import { APARTADOS, apartadoDeRuta } from "@/data/apartados";
import T, { bi } from "@/i18n/T";
import { useIdioma } from "@/i18n/useIdioma";

const TXT = {
  menu: bi("Menú", "Menú"),
  enEste: bi("En este apartado", "Neste apartado"),
  otros: bi("Otros apartados", "Outros apartados"),
  todos: bi("Apartados", "Apartados"),
  inicio: bi("Inicio", "Inicio"),
};

/**
 * Cabecera de las páginas interiores: logotipo (lleva a la portada), el MENÚ DESPLEGABLE del
 * apartado, la lista de presupuesto y el selector de idioma. Sin teléfono ni WhatsApp: el contacto
 * es el botón flotante. En la portada no sale: allí los botones son la propia página.
 *
 * EL MENÚ es navegación, no un menú de aplicación: un botón y una lista de enlaces que se recorren
 * con Tab. Se abre con la API nativa de popover (`popovertarget`): el navegador cierra con Escape y
 * al pulsar fuera, y devuelve el foco al botón. Aquí solo se copia el estado a `aria-expanded` y se
 * cierra al elegir un enlace.
 */
export default function Cabecera() {
  const pathname = usePathname() ?? "/";
  const idioma = useIdioma();
  const lista = useRef<HTMLDivElement>(null);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const el = lista.current;
    if (!el) return;
    const alCambiar = (e: Event) => setAbierto((e as ToggleEvent).newState === "open");
    el.addEventListener("toggle", alCambiar);
    return () => el.removeEventListener("toggle", alCambiar);
  }, [pathname]);

  if (pathname === "/") return null;
  const actual = APARTADOS.find((a) => a.id === apartadoDeRuta(pathname)) ?? null;
  const otros = APARTADOS.filter((a) => a.id !== actual?.id);
  const cerrar = () => {
    if (lista.current?.matches(":popover-open")) lista.current.hidePopover();
  };
  const enlace = "flex min-h-11 items-center gap-2.5 px-3 text-[15px] font-medium text-marino hover:bg-niebla";

  return (
    <header className="cristal-claro fixed inset-x-0 top-0 z-40 border-b text-marino">
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-2">
        <Link href="/" className="flex h-11 shrink-0 items-center text-marca" aria-label={idioma === "gl" ? "Grada Sports, inicio" : "Grada Sports, inicio"}>
          <Logotipo compacto className="text-[26px] sm:text-[34px] lg:text-[38px]" />
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label={idioma === "gl" ? "Menú do apartado" : "Menú del apartado"}>
            <button
              type="button"
              id="boton-menu"
              popoverTarget="menu-apartado"
              aria-controls="menu-apartado"
              aria-expanded={abierto}
              className="inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full border border-marino bg-marino px-4 text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-marino-hondo"
            >
              <Menu aria-hidden className="size-5 shrink-0 sm:hidden" strokeWidth={1.75} />
              <span className="sr-only sm:not-sr-only">{actual ? <T t={actual.nombre} /> : <T t={TXT.menu} />}</span>
              <ChevronDown aria-hidden className="hidden size-4 shrink-0 transition-transform sm:block" style={{ rotate: abierto ? "180deg" : undefined }} />
            </button>

            {/* Va justo detrás del botón: así el navegador los relaciona sin más atributos. */}
            <div ref={lista} id="menu-apartado" popover="auto" className="menu-apartado">
              {actual ? (
                <>
                  <p className="etiqueta px-3 pt-1 pb-1 text-gris">
                    <T t={TXT.enEste} />
                  </p>
                  <ul>
                    <li>
                      <Link href={actual.ruta} onClick={cerrar} aria-current={pathname === actual.ruta ? "page" : undefined} className={`${enlace} font-extrabold`}>
                        <T t={actual.nombre} />
                      </Link>
                    </li>
                    {actual.subapartados.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} onClick={cerrar} aria-current={pathname === s.href ? "page" : undefined} className={`${enlace} pl-6`}>
                          <T t={s.nombre} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
              <p className={`etiqueta px-3 pb-1 text-gris ${actual ? "mt-2 border-t border-linea pt-3" : "pt-1"}`}>
                <T t={actual ? TXT.otros : TXT.todos} />
              </p>
              <ul>
                {otros.map((a) => {
                  const Icono = ICONO_APARTADO[a.id];
                  return (
                    <li key={a.id}>
                      <Link href={a.ruta} onClick={cerrar} className={enlace}>
                        <Icono aria-hidden className="size-4 shrink-0 text-marca" strokeWidth={1.75} />
                        <T t={a.nombre} />
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link href="/" onClick={cerrar} className={enlace}>
                    <Home aria-hidden className="size-4 shrink-0 text-marca" strokeWidth={1.75} />
                    <T t={TXT.inicio} />
                  </Link>
                </li>
              </ul>
            </div>
          </nav>

          <ListaPresupuesto />
          <SelectorIdioma />
        </div>
      </div>
    </header>
  );
}
