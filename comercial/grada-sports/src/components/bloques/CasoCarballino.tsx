import { Camera } from "lucide-react";

/**
 * Hueco del caso real: un gimnasio funcional de O Carballiño que Grada equipó desde una nave
 * vacía. No hay fotos ni nombre todavía: se deja el marco rotulado, sin datos ni cifras inventadas.
 */
export default function CasoCarballino() {
  return (
    <section aria-labelledby="caso-titulo" className="container-page py-12 sm:py-16">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
        <div>
          <p className="etiqueta text-marca-oscuro">Un proyecto nuestro</p>
          <h2 id="caso-titulo" className="titular mt-3 text-[clamp(1.9rem,4.5vw,3rem)]">
            De nave vacía a gimnasio funcional, en O Carballiño
          </h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-gris">Equipamos un gimnasio funcional en O Carballiño desde cero: el local era una nave vacía.</p>
        </div>
        <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 border-2 border-dashed border-gris bg-hueso p-6 text-center">
          <Camera aria-hidden className="size-8 text-gris" strokeWidth={1.5} />
          <p className="text-[15px] font-bold text-marino">[FOTOS PENDIENTES: caso de O Carballiño]</p>
          <p className="max-w-sm text-[14px] text-gris">Aquí van las fotos del antes y el después, el nombre del centro y lo que se instaló, cuando nos las pases.</p>
        </div>
      </div>
    </section>
  );
}
