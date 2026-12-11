import Link from "next/link";
import Foto from "@/components/ui/Foto";
import { PRECIO, type Producto } from "@/data/catalogo";
import { cn } from "@/lib/utils";

/**
 * Tarjeta de producto: foto grande sobre gris azulado claro (el blanco de las fotos se funde con
 * `mix-blend-multiply`) y debajo, sin caja: subgrupo, nombre y «Precio bajo consulta».
 */
export default function TarjetaProducto({ producto, className }: { producto: Producto; className?: string }) {
  return (
    <Link href={`/producto/${producto.slug}`} className={cn("group flex flex-col", className)}>
      <div className="relative aspect-square overflow-hidden bg-hueso">
        <Foto imagen={producto.mini} alt="" contener className="p-5 mix-blend-multiply transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
        {producto.marca ? <span className="absolute bottom-2 left-2 bg-white px-2 py-1 text-[12px] font-semibold text-marino">{producto.marca}</span> : null}
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <p className="text-[12px] font-semibold text-marca-oscuro">{producto.subgrupo}</p>
        <h3 className="mt-0.5 line-clamp-3 text-[15px] leading-snug font-bold text-marino group-hover:underline group-hover:underline-offset-2">{producto.nombre}</h3>
        <p className="mt-auto pt-2 text-[13px] text-gris">{PRECIO}</p>
      </div>
    </Link>
  );
}
