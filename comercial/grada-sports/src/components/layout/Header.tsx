"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, MessageCircle, Phone } from "lucide-react";
import CurvedMenu from "@/components/ui/curved-menu";
import Logo from "@/components/ui/Logo";
import { NEGOCIO } from "@/data/negocio";
import { useScrollPastPixels } from "@/hooks/useScrollPast";
import { cn } from "@/lib/utils";
import { MENU_CATALOGO, MENU_SERVICIOS } from "./navegacion";

/**
 * Cabecera fija: franja marina con las condiciones y el teléfono, y fila blanca con el logo, el
 * menú y el botón de presupuesto. En escritorio, «Catálogo» despliega las 7 secciones; en el móvil
 * todo va en el menú curvo. No hay carrito ni buscador: Grada no vende online.
 */
export default function Header() {
  const pathname = usePathname() ?? "/";
  const scrolled = useScrollPastPixels(24);
  const activo = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const enCatalogo = pathname.startsWith("/categoria") || pathname.startsWith("/producto");

  const itemsMovil = [
    ...MENU_SERVICIOS.map((m) => ({ heading: m.nombre, href: m.href, subheading: m.descripcion, active: activo(m.href) })),
    ...MENU_CATALOGO.map((m) => ({ heading: m.nombre, href: m.href, active: activo(m.href) })),
  ];

  const enlace = "relative inline-flex h-16 items-center gap-1 text-[13px] font-medium uppercase tracking-[0.06em] transition-colors after:absolute after:bottom-[16px] after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-marca after:transition-transform after:duration-300 hover:after:scale-x-100";

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 bg-white text-marino transition-shadow duration-300", scrolled && "shadow-[0_1px_0_var(--color-linea),0_12px_24px_-20px_rgba(14,59,82,0.35)]")}>
      <div className="bg-marino">
        <div className="container-page flex h-8 items-center justify-center gap-4 text-[12px] font-semibold text-white sm:justify-between">
          <p className="truncate">{NEGOCIO.condiciones}</p>
          <p className="hidden shrink-0 items-center gap-4 sm:flex">
            <a href={NEGOCIO.telefono.tel} className="inline-flex items-center gap-1.5 underline-offset-2 hover:underline">
              <Phone aria-hidden className="size-3.5" /> {NEGOCIO.telefono.display}
            </a>
            <a href={`mailto:${NEGOCIO.email}`} className="hidden items-center gap-1.5 underline-offset-2 hover:underline md:inline-flex">
              <Mail aria-hidden className="size-3.5" /> {NEGOCIO.email}
            </a>
          </p>
        </div>
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="block shrink-0" aria-label="Grada Sports, inicio">
          <Logo className="h-9 sm:h-10" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            <li className="group/item relative">
              <Link href={MENU_CATALOGO[0]!.href} aria-current={enCatalogo ? "page" : undefined} className={cn(enlace, enCatalogo ? "after:scale-x-100" : "after:scale-x-0")}>
                Catálogo
                <ChevronDown aria-hidden className="size-4 transition-transform group-focus-within/item:rotate-180 group-hover/item:rotate-180" />
              </Link>
              <div className="invisible absolute top-full left-1/2 w-[44rem] -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-300 group-focus-within/item:visible group-focus-within/item:translate-y-0 group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:opacity-100">
                <ul className="grid grid-cols-2 gap-px border border-linea bg-linea shadow-[var(--shadow-card)]">
                  {MENU_CATALOGO.map((m) => (
                    <li key={m.href} className="last:col-span-2">
                      <Link href={m.href} className="block h-full bg-white p-4 transition-colors hover:bg-niebla focus-visible:bg-niebla">
                        <span className="subtitular block text-[17px]">{m.nombre}</span>
                        <span className="mt-1 block text-[13px] leading-snug text-gris">{m.descripcion}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            {MENU_SERVICIOS.map((m) => (
              <li key={m.href}>
                <Link href={m.href} aria-current={activo(m.href) ? "page" : undefined} className={cn(enlace, activo(m.href) ? "after:scale-x-100" : "after:scale-x-0")}>
                  {m.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={NEGOCIO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 bg-marca-oscuro px-4 text-[13px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-marino sm:inline-flex"
          >
            <MessageCircle aria-hidden className="size-4" /> Pide presupuesto
          </a>
          <div className="lg:hidden">
            <CurvedMenu
              items={itemsMovil}
              label="Menú"
              openLabel="Abrir el menú"
              closeLabel="Cerrar el menú"
              heading="Grada Sports"
              triggerClassName="text-marino"
              footer={
                <div className="space-y-1 border-t border-linea pt-5 text-[15px] text-gris">
                  <a href={NEGOCIO.whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2 font-semibold text-marino">
                    <MessageCircle aria-hidden className="size-5" /> Pide presupuesto por WhatsApp
                  </a>
                  <a href={NEGOCIO.telefono.tel} className="flex min-h-12 items-center gap-2 hover:text-marino">
                    <Phone aria-hidden className="size-5" /> {NEGOCIO.telefono.display}
                  </a>
                  <a href={`mailto:${NEGOCIO.email}`} className="flex min-h-12 items-center gap-2 hover:text-marino">
                    <Mail aria-hidden className="size-5" /> {NEGOCIO.email}
                  </a>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </header>
  );
}
