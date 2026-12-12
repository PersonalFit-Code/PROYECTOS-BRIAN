import { cn } from "@/lib/utils";

/**
 * Símbolo de Grada Sports redibujado: cuatro arcos concéntricos, como las calles de una pista en
 * la curva. Trazos en `currentColor`: coge el color del texto que lo rodea.
 */
export function SimboloGrada({ className }: { className?: string }) {
  /* Centro abajo a la izquierda. Cada arco va de arriba (horizontal) a la derecha (vertical). */
  const radios = [94, 76, 58, 40];
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={10} aria-hidden className={className}>
      {radios.map((r, i) => (
        /* `pathLength={1}` deja que la animación de entrada dibuje cada arco con un solo número. */
        <path key={r} d={`M0 ${100 - r}A${r} ${r} 0 0 1 ${r} 100`} pathLength={1} style={{ ["--i" as string]: i }} />
      ))}
    </svg>
  );
}

/**
 * Logotipo hecho en código con la letra de la web (Inter Tight): «Grada» en 900 muy junta,
 * «SPORTS» debajo en 500 repartida a todo el ancho, y el símbolo de los arcos a la derecha.
 *
 * TODO VA EN `em`: el tamaño lo pone quien lo usa con `font-size` (por clase o por estilo).
 * Mide unos 3,7em de ancho por 1em de alto (medido en el navegador).
 * Es decorativo para el lector de pantalla: quien lo usa pone el texto accesible.
 *
 * `animado` (solo en la portada) parte «Grada» en letras para la animación de entrada: los arcos se
 * dibujan y las letras suben. La animación es CSS (`.logo-intro` en globals.css) y solo corre
 * mientras <html> lleva `data-intro`.
 */
export default function Logotipo({ className, compacto = false, animado = false }: { className?: string; compacto?: boolean; animado?: boolean }) {
  return (
    <span aria-hidden className={cn("inline-flex items-stretch gap-[0.1em] leading-none whitespace-nowrap select-none", animado && "logo-intro", className)}>
      <span className="inline-flex flex-col">
        <span className="block font-black tracking-[-0.055em]" style={{ lineHeight: 0.78 }}>
          {animado
            ? "Grada".split("").map((letra, i) => (
                <span key={i} className="logo-letra" style={{ ["--i" as string]: i }}>
                  {letra}
                </span>
              ))
            : "Grada"}
        </span>
        {/* Cada letra es una caja: así «SPORTS» ocupa justo el ancho de «Grada», mida lo que mida. */}
        <span className={cn("logo-sports mt-[0.1em] flex justify-between pr-[0.06em] pl-[0.07em] font-medium", compacto ? "text-[0.27em]" : "text-[0.2em]")} style={{ lineHeight: 1 }}>
          {"SPORTS".split("").map((letra, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>
              {letra}
            </span>
          ))}
        </span>
      </span>
      {/* El símbolo va de la línea de arriba de la «G» a la base de «SPORTS». */}
      <SimboloGrada className="mt-[0.06em] h-[0.94em] w-[0.94em] shrink-0" />
    </span>
  );
}
