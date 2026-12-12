import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import TarjetaProducto from "@/components/tienda/TarjetaProducto";
import type { Producto } from "@/data/catalogo";
import { enlaceNecesidad, type Necesidad } from "@/data/apartados";
import T, { type Bi } from "@/i18n/T";
import { cn } from "@/lib/utils";
import { ICONO_NECESIDAD } from "./iconos";

/** Sección de una página de apartado: ancla para el menú, etiqueta opcional, titular y contenido. */
export function Seccion({ id, titulo, etiqueta, texto, fondo = false, children }: { id: string; titulo: Bi; etiqueta?: Bi; texto?: Bi; fondo?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={cn("scroll-mt-[var(--header-h)]", fondo && "bg-niebla")}>
      <div className="container-page py-10 sm:py-12">
        {etiqueta ? (
          <p className="etiqueta mb-2 text-marca-oscuro">
            <T t={etiqueta} />
          </p>
        ) : null}
        <h2 id={`${id}-titulo`} className="titular text-[clamp(1.75rem,3.6vw,2.5rem)]">
          <T t={titulo} />
        </h2>
        {texto ? (
          <p className="mt-3 text-[16px] leading-relaxed text-gris">
            <T t={texto} />
          </p>
        ) : null}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

/** Tarjeta de una necesidad: icono, título y una línea. Es un enlace si hay grupo en el catálogo. */
function TarjetaNecesidad({ necesidad }: { necesidad: Necesidad }) {
  const Icono = ICONO_NECESIDAD[necesidad.icono];
  const href = enlaceNecesidad(necesidad);
  const caja = "flex h-full min-h-[4.5rem] items-start gap-3 border border-linea bg-white p-4 text-left xl:p-5";
  const dentro = (
    <>
      <Icono aria-hidden className="mt-0.5 size-7 shrink-0 text-marca" strokeWidth={1.5} />
      <span className="min-w-0 flex-1">
        {necesidad.para ? (
          <span className="etiqueta block text-[11px] text-marca-oscuro">
            <T t={necesidad.para} />
          </span>
        ) : null}
        <span className="subtitular block text-[18px]">
          <T t={necesidad.titulo} />
        </span>
        <span className="mt-0.5 block text-[15px] leading-snug text-gris">
          <T t={necesidad.texto} />
        </span>
      </span>
      {href ? <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-gris transition-transform group-hover:translate-x-1 group-hover:text-marino" /> : null}
    </>
  );
  return href ? (
    <Link href={href} className={cn(caja, "group transition-colors hover:border-marino")}>
      {dentro}
    </Link>
  ) : (
    <div className={caja}>{dentro}</div>
  );
}

export function RejillaNecesidades({ necesidades }: { necesidades: Necesidad[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {necesidades.map((n) => (
        <li key={n.titulo.es}>
          <TarjetaNecesidad necesidad={n} />
        </li>
      ))}
    </ul>
  );
}

/** Una muestra de productos del catálogo, con su botón de lista y su consulta por WhatsApp. */
export function RejillaProductos({ productos }: { productos: Producto[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4">
      {productos.map((p) => (
        <li key={p.slug} className="flex">
          <TarjetaProducto producto={p} className="w-full" />
        </li>
      ))}
    </ul>
  );
}
