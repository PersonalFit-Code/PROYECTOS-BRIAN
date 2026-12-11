"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { ICONO_PANEL } from "@/components/portada/iconos";
import Logotipo from "@/components/ui/Logotipo";
import { NEGOCIO } from "@/data/negocio";
import { PANELES, enlacePanel, type PanelId } from "@/data/paneles";
import { useScrollPastPixels } from "@/hooks/useScrollPast";
import { cn } from "@/lib/utils";

/** Qué botón se marca en cada página. */
function panelDe(pathname: string): PanelId | null {
  if (pathname.startsWith("/equipa-tu-box")) return "box";
  if (pathname.startsWith("/instalaciones")) return "instalaciones";
  if (pathname.startsWith("/categoria") || pathname.startsWith("/producto")) return "catalogo";
  return null;
}

/**
 * Cabecera compacta de las páginas interiores: el logotipo en pequeño (lleva a la portada), los
 * mismos cuatro botones de la portada (cada uno abre su panel allí: `/#box`, `/#catalogo`…) y el
 * contacto. En la portada no sale: allí los botones y el logotipo son la propia página.
 * En el móvil los botones van en una fila que se desliza; el borde derecho se difumina para que
 * se vea que hay más.
 */
export default function Cabecera() {
  const pathname = usePathname() ?? "/";
  const scrolled = useScrollPastPixels(24);
  if (pathname === "/") return null;
  const marcado = panelDe(pathname);

  return (
    <header className={cn("cristal-claro fixed inset-x-0 top-0 z-40 border-b text-marino transition-shadow duration-300", scrolled && "shadow-[0_1px_0_var(--color-linea),0_12px_24px_-20px_rgba(14,59,82,0.35)]")}>
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 lg:h-[72px] lg:flex-nowrap">
        <Link href="/" className="flex h-14 shrink-0 items-center text-marca lg:h-auto" aria-label="Grada Sports, inicio">
          <Logotipo compacto className="text-[34px] lg:text-[38px]" />
        </Link>

        <nav aria-label="Principal" className="cabecera-botones order-last -mx-4 w-[calc(100%+2rem)] sm:-mx-6 sm:w-[calc(100%+3rem)] lg:order-none lg:mx-0 lg:w-auto lg:flex-1">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-2 sm:px-6 lg:justify-center lg:overflow-visible lg:px-0 lg:pb-0">
            {PANELES.map((p) => {
              const Icono = ICONO_PANEL[p.id];
              const activo = marcado === p.id;
              return (
                <li key={p.id} className="shrink-0 last:pr-8 lg:last:pr-0">
                  <Link
                    href={enlacePanel(p.id)}
                    aria-current={activo ? "true" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 border px-3 text-[12px] font-medium tracking-[0.06em] whitespace-nowrap uppercase transition-colors xl:px-4 xl:text-[13px]",
                      activo ? "border-marino bg-marino text-white" : "border-linea bg-white text-marino hover:border-marino",
                    )}
                  >
                    <Icono aria-hidden className={cn("size-4 shrink-0", activo ? "text-cielo" : "text-marca")} strokeWidth={1.75} />
                    {p.boton}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-4">
          <a href={NEGOCIO.telefono.tel} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 text-[13px] font-medium tracking-[0.06em] uppercase underline-offset-4 hover:underline">
            <Phone aria-hidden className="size-4" />
            <span className="sr-only sm:not-sr-only">{NEGOCIO.telefono.display}</span>
          </a>
          <a
            href={NEGOCIO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 bg-marca-oscuro px-3 text-[12px] font-medium tracking-[0.06em] text-white uppercase transition-colors hover:bg-marino xl:px-4 xl:text-[13px]"
          >
            <MessageCircle aria-hidden className="size-4" /> WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
