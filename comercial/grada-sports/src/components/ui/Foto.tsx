import type { Imagen } from "@/data/catalogo";
import { cn } from "@/lib/utils";

/**
 * Foto servida desde `public/` (las genera scripts/generar_datos.py). Lleva siempre `width` y
 * `height` para que el navegador reserve el hueco y la página no salte al cargar. Solo la foto
 * principal de cada página va con `prioridad` (carga inmediata y prioridad alta); el resto, diferida.
 * `<img>` normal a propósito: ya son .webp del tamaño justo y no hace falta el optimizador.
 */
export default function Foto({ imagen, alt, className, prioridad = false, contener = false }: { imagen: Imagen; alt: string; className?: string; prioridad?: boolean; contener?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imagen.src}
      width={imagen.ancho}
      height={imagen.alto}
      alt={alt}
      loading={prioridad ? "eager" : "lazy"}
      fetchPriority={prioridad ? "high" : undefined}
      decoding={prioridad ? "sync" : "async"}
      className={cn("h-full w-full", contener ? "object-contain" : "object-cover", className)}
    />
  );
}
