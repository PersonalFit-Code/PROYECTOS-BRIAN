import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import Foto from "@/components/ui/Foto";
import { SECCIONES, TOTAL_CATALOGO, type Producto } from "@/data/catalogo";
import { CTA_PRODUCTO, NEGOCIO, enlaceWhatsApp, enlaceWhatsAppProducto } from "@/data/negocio";
import { enlaceNecesidad, type Necesidad, type Panel } from "@/data/paneles";
import { cn } from "@/lib/utils";
import { ICONO_NECESIDAD } from "./iconos";

const numero = (n: number) => new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(n);

/** Tarjeta de una necesidad: icono, título y una línea. Es un enlace si hay grupo en el catálogo. */
function TarjetaNecesidad({ necesidad }: { necesidad: Necesidad }) {
  const Icono = ICONO_NECESIDAD[necesidad.icono];
  const href = enlaceNecesidad(necesidad);
  const caja = "flex h-full min-h-[4.5rem] items-start gap-3 border border-linea bg-white p-3 text-left sm:p-4 xl:min-h-32 xl:p-5";
  const dentro = (
    <>
      <Icono aria-hidden className="mt-0.5 size-6 shrink-0 text-marca xl:size-8" strokeWidth={1.5} />
      <span className="min-w-0 flex-1">
        {necesidad.para ? <span className="etiqueta block text-[11px] text-marca-oscuro">{necesidad.para}</span> : null}
        <span className="subtitular block text-[16px] sm:text-[17px] xl:text-[20px]">{necesidad.titulo}</span>
        <span className="mt-0.5 block text-[14px] leading-snug text-gris xl:mt-1 xl:text-[15px]">{necesidad.texto}</span>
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

/** Producto de muestra en una fila: foto, nombre (enlace a la ficha) y su consulta por WhatsApp. */
function FilaProducto({ producto }: { producto: Producto }) {
  return (
    <div className="flex items-center gap-3 border border-linea bg-white p-2 xl:gap-4 xl:p-3">
      <Link href={`/producto/${producto.slug}`} tabIndex={-1} aria-hidden className="block size-16 shrink-0 overflow-hidden bg-hueso xl:size-20">
        <Foto imagen={producto.mini} alt="" contener className="p-1 mix-blend-multiply" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link href={`/producto/${producto.slug}`} className="line-clamp-2 text-[14px] leading-snug xl:text-[16px] font-bold text-marino underline-offset-2 hover:underline">
          {producto.nombre}
        </Link>
        <a
          href={enlaceWhatsAppProducto(producto)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex min-h-6 items-center gap-1 text-[12px] font-medium tracking-[0.06em] text-marca-oscuro uppercase underline-offset-4 hover:text-marino hover:underline"
        >
          {CTA_PRODUCTO}
          <span className="sr-only"> de {producto.nombre}</span>
          <ArrowUpRight aria-hidden className="size-3.5 shrink-0" />
        </a>
      </div>
    </div>
  );
}

/** Cuerpo de los paneles de necesidades (box, instalaciones, concellos). Se pinta en el servidor. */
export function CuerpoNecesidades({ panel, productos }: { panel: Panel; productos: Producto[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
      <div>
        <p className="text-[16px] leading-relaxed text-gris">{panel.texto}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {panel.necesidades.map((n) => (
            <li key={n.titulo} data-entra>
              <TarjetaNecesidad necesidad={n} />
            </li>
          ))}
        </ul>
      </div>
      {productos.length > 0 ? (
        <div>
          <h3 className="etiqueta text-gris">Una muestra del catálogo</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {productos.map((p) => (
              <li key={p.slug} data-entra>
                <FilaProducto producto={p} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/** Cuerpo del panel «Catálogo»: las 7 secciones con su foto y cuántos productos tienen. */
export function CuerpoCatalogo() {
  return (
    <div>
      <p className="text-[16px] leading-relaxed text-gris">
        {numero(TOTAL_CATALOGO)} productos de primeras marcas. {NEGOCIO.condiciones}.
      </p>
      <ul className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {SECCIONES.map((s) => (
          <li key={s.slug} data-entra>
            <Link href={`/categoria/${s.slug}`} className="group flex h-full flex-col border border-linea bg-white transition-colors hover:border-marino">
              <span className="block aspect-[16/9] overflow-hidden bg-hueso lg:aspect-[2/1]">
                <Foto imagen={s.imagen} alt="" className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
              </span>
              <span className="flex flex-1 items-end justify-between gap-2 p-3">
                <span>
                  <span className="subtitular block text-[16px] sm:text-[18px]">{s.nombre}</span>
                  <span className="cifras block text-[13px] text-gris">{numero(s.total)} productos</span>
                </span>
                <ArrowRight aria-hidden className="mb-1 size-4 shrink-0 text-gris transition-transform group-hover:translate-x-1 group-hover:text-marino" />
              </span>
            </Link>
          </li>
        ))}
        <li data-entra>
          <a
            href={enlaceWhatsApp("Hola, busco un producto y no lo encuentro en vuestra web. ¿Me ayudáis?")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full min-h-28 flex-col justify-between bg-marca-oscuro p-3 text-white transition-colors hover:bg-marino"
          >
            <span className="subtitular block text-[16px] sm:text-[18px]">¿No encuentras lo que buscas?</span>
            <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] uppercase">
              <MessageCircle aria-hidden className="size-4 shrink-0" /> Pregúntanos
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
}
