import Link from "next/link";
import { MessageCircle } from "lucide-react";
import BotonLista from "@/components/tienda/BotonLista";
import { EnlaceWA } from "@/components/ui/EnlaceWA";
import Foto from "@/components/ui/Foto";
import { CONSULTA } from "@/data/apartados";
import type { Producto } from "@/data/catalogo";
import { NEGOCIO, mensajeProductoBi } from "@/data/negocio";
import T from "@/i18n/T";
import { cn } from "@/lib/utils";

/**
 * Tarjeta de producto: foto grande sobre gris azulado claro (el blanco de las fotos se funde con
 * `mix-blend-multiply`) y debajo, sin caja: subgrupo, nombre y «Precio bajo consulta».
 * Abajo, dos botones FUERA del enlace a la ficha (un enlace no puede llevar otro dentro): añadir a
 * la lista de presupuesto y consultar por WhatsApp con el nombre y la referencia ya escritos.
 */
export default function TarjetaProducto({ producto, className }: { producto: Producto; className?: string }) {
  return (
    <article className={cn("flex flex-col", className)}>
      <Link href={`/producto/${producto.slug}`} className="group flex flex-1 flex-col">
        <div className="relative aspect-square overflow-hidden bg-hueso">
          <Foto imagen={producto.mini} alt="" contener className="p-5 mix-blend-multiply transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
          {producto.marca ? <span className="absolute bottom-2 left-2 bg-white px-2 py-1 text-[12px] font-semibold text-marino">{producto.marca}</span> : null}
        </div>
        <div className="flex flex-1 flex-col pt-3">
          <p className="text-[12px] font-semibold text-marca-oscuro">{producto.subgrupo}</p>
          <h3 className="mt-0.5 line-clamp-3 text-[15px] leading-snug font-bold text-marino group-hover:underline group-hover:underline-offset-2">{producto.nombre}</h3>
          <p className="mt-1.5 text-[13px] text-gris">
            <T t={NEGOCIO.precio} />
          </p>
        </div>
      </Link>
      <BotonLista producto={{ id: producto.id, nombre: producto.nombre, slug: producto.slug }} className="mt-3" />
      <EnlaceWA
        mensaje={mensajeProductoBi(producto)}
        className="mt-1.5 flex min-h-11 items-center justify-center gap-2 border border-marino px-2 py-1.5 text-center text-[12px] leading-tight font-medium tracking-[0.06em] text-marino uppercase transition-colors hover:bg-marino hover:text-white"
      >
        <MessageCircle aria-hidden className="hidden size-4 shrink-0 sm:block" />
        <span>
          <T t={CONSULTA} />
          <span className="sr-only">: {producto.nombre}</span>
        </span>
      </EnlaceWA>
    </article>
  );
}
