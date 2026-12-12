import { Camera } from "lucide-react";
import T, { bi } from "@/i18n/T";

const TXT = {
  etiqueta: bi("Un proyecto nuestro", "Un proxecto noso"),
  titulo: bi("De nave vacía a gimnasio funcional, en O Carballiño", "De nave baleira a ximnasio funcional, no Carballiño"),
  texto: bi("Equipamos un gimnasio funcional en O Carballiño desde cero: el local era una nave vacía.", "Equipamos un ximnasio funcional no Carballiño desde cero: o local era unha nave baleira."),
  fotos: bi("[FOTOS PENDIENTES: caso de O Carballiño]", "[FOTOS PENDENTES: caso do Carballiño]"),
  nota: bi(
    "Aquí van las fotos del antes y el después, el nombre del centro y lo que se instaló, cuando nos las pases.",
    "Aquí van as fotos do antes e o despois, o nome do centro e o que se instalou, cando nolas pases.",
  ),
};

/**
 * Hueco del caso real: un gimnasio funcional de O Carballiño que Grada equipó desde una nave
 * vacía. No hay fotos ni nombre todavía: se deja el marco rotulado, sin datos ni cifras inventadas.
 */
export default function CasoCarballino() {
  return (
    <section id="caso" aria-labelledby="caso-titulo" className="scroll-mt-[var(--header-h)] bg-niebla">
      <div className="container-page grid gap-8 py-10 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
        <div>
          <p className="etiqueta text-marca-oscuro">
            <T t={TXT.etiqueta} />
          </p>
          <h2 id="caso-titulo" className="titular mt-3 text-[clamp(1.9rem,4.5vw,3rem)]">
            <T t={TXT.titulo} />
          </h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-gris">
            <T t={TXT.texto} />
          </p>
        </div>
        <div className="flex min-h-52 flex-col items-center justify-center gap-2.5 border border-dashed border-gris/70 bg-white p-6 text-center">
          <Camera aria-hidden className="size-8 text-gris" strokeWidth={1.5} />
          <p className="text-[15px] font-bold text-marino">
            <T t={TXT.fotos} />
          </p>
          <p className="max-w-sm text-[14px] text-gris">
            <T t={TXT.nota} />
          </p>
        </div>
      </div>
    </section>
  );
}
