"use client";

import Marquee from "@/components/ui/Marquee";

/** Carril con los tipos de cliente que Grada dice equipar en su web. */
const ITEMS = ["Gimnasios", "Boxes", "Clubes", "Colegios", "Ayuntamientos", "Galicia"];

export default function Marquesina() {
  return (
    <div className="bg-marca-oscuro py-4 text-white">
      <Marquee pauseOnHover repeat={4} fade={false} className="[--duration:50s] [--gap:2.5rem]">
        {ITEMS.map((texto) => (
          <span key={texto} className="flex items-center gap-10">
            <span className="subtitular text-[20px] whitespace-nowrap">{texto}</span>
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-white/50" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
