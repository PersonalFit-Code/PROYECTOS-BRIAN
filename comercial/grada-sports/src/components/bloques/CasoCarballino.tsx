import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Hueco del caso real: un gimnasio funcional de O Carballiño que Grada equipó desde una nave
 * vacía. No hay fotos ni nombre todavía: se deja el marco rotulado, sin datos ni cifras inventadas.
 */
export default function CasoCarballino({ compacto = false }: { compacto?: boolean }) {
  return (
    <section aria-labelledby="caso-titulo" className={cn("container-page", compacto ? "py-6 sm:py-8" : "py-10 sm:py-12")}>
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
        <div>
          <p className="etiqueta text-marca-oscuro">Un proyecto nuestro</p>
          <h2 id="caso-titulo" className={cn("titular mt-3", compacto ? "text-[clamp(1.5rem,3vw,2.1rem)]" : "text-[clamp(1.9rem,4.5vw,3rem)]")}>
            De nave vacía a gimnasio funcional, en O Carballiño
          </h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-gris">Equipamos un gimnasio funcional en O Carballiño desde cero: el local era una nave vacía.</p>
        </div>
        <div className={cn("flex flex-col items-center justify-center gap-2.5 border border-dashed border-gris/70 bg-white p-6 text-center", compacto ? "min-h-36" : "min-h-52")}>
          <Camera aria-hidden className="size-8 text-gris" strokeWidth={1.5} />
          <p className="text-[15px] font-bold text-marino">[FOTOS PENDIENTES: caso de O Carballiño]</p>
          <p className="max-w-sm text-[14px] text-gris">Aquí van las fotos del antes y el después, el nombre del centro y lo que se instaló, cuando nos las pases.</p>
        </div>
      </div>
    </section>
  );
}
