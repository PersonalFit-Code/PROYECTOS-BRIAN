"use client";

import { useState } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import { PENDIENTE, enlaceWhatsApp } from "@/data/negocio";
import T, { bi } from "@/i18n/T";
import { useIdioma } from "@/i18n/useIdioma";
import { cn } from "@/lib/utils";

/**
 * Mapa de Galicia dibujado a mano en SVG: las cuatro provincias con un contorno ESQUEMÁTICO (no es
 * cartografía). Sirve para una cosa: que la persona diga dónde está y pida que vayamos a ver el
 * espacio y a medir. Las provincias se eligen con botones normales (teclado y lector de pantalla);
 * el dibujo también se puede pulsar, pero es un adorno para quien usa ratón o dedo.
 */
const PROVINCIAS = [
  { id: "a-coruna", nombre: "A Coruña", x: 64, y: 84, d: "M47 123L39.6 127L24.9 135L20.5 129L24.9 117L21.3 111L7.3 99L11 84L12.5 74L25.7 64L41.8 57L62.4 57L71.2 51L82.2 49L78.5 39L93.2 25L107.9 13L123.3 10L122.5 27L115.2 41L110.1 56L104.2 71L100.5 87L102.7 99L105.7 105L93.2 109L77 110L62.4 115Z" },
  { id: "lugo", nombre: "Lugo", x: 143, y: 84, d: "M123.3 10L129.9 18L143.1 19L155.6 29L171.7 34L170.2 47L181.2 64L186.4 79L182.7 97L171.7 117L168.8 134L188.6 141L172.4 143L159.2 151L140.9 149L120.3 145L109.3 134L107.9 119L105.7 105L102.7 99L100.5 87L104.2 71L110.1 56L115.2 41L122.5 27Z" },
  { id: "ourense", nombre: "Ourense", x: 138, y: 177, d: "M109.3 134L120.3 145L140.9 149L159.2 151L172.4 143L188.6 141L193 151L188.6 167L175.4 181L174.6 193L159.2 201L140.9 207L122.5 199L104.2 202L91.7 208L85.8 189L85.8 175L84.4 164L87.3 151L99.1 144Z" },
  { id: "pontevedra", nombre: "Pontevedra", x: 70, y: 150, d: "M47 123L62.4 115L77 110L93.2 109L105.7 105L107.9 119L109.3 134L99.1 144L87.3 151L84.4 164L85.8 175L67.5 181L52.8 185L36.7 202L36 178L41.8 166L36.7 156L47.7 149L33 142L41.8 133Z" },
] as const;

const TXT = {
  etiqueta: bi("Somos de aquí", "Somos de aquí"),
  titulo: bi("Vamos a verte y medimos", "Imos verte e medimos"),
  texto: bi(
    "Trabajamos en Galicia. Antes de presupuestar podemos ir a ver el espacio y tomar medidas. Dinos en qué provincia estás.",
    "Traballamos en Galicia. Antes de orzar podemos ir ver o espazo e tomar medidas. Dinos en que provincia estás.",
  ),
  elige: bi("¿En qué provincia estás?", "En que provincia estás?"),
  pedir: bi("Pedir que vengáis a medir", "Pedir que veñades medir"),
  pendiente: bi(`Zonas a las que os desplazáis y si la visita tiene coste: ${PENDIENTE}`, `Zonas ás que vos desprazades e se a visita ten custo: ${PENDIENTE}`),
};

export default function MapaGalicia() {
  const idioma = useIdioma();
  const [elegida, setElegida] = useState<string | null>(null);
  const provincia = PROVINCIAS.find((p) => p.id === elegida);
  const mensaje = provincia
    ? idioma === "gl"
      ? `Ola, estou na provincia de ${provincia.nombre}. Podedes vir ver o espazo e medir?`
      : `Hola, estoy en la provincia de ${provincia.nombre}. ¿Podéis venir a ver el espacio y medir?`
    : idioma === "gl"
      ? "Ola, estou en Galicia. Podedes vir ver o espazo e medir?"
      : "Hola, estoy en Galicia. ¿Podéis venir a ver el espacio y medir?";

  return (
    <div className="flex h-full flex-col border border-linea bg-white p-4 sm:p-5">
      <p className="etiqueta text-marca-oscuro">
        <T t={TXT.etiqueta} />
      </p>
      <h3 className="titular mt-2 text-[clamp(1.5rem,2.6vw,2rem)]">
        <T t={TXT.titulo} />
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-gris">
        <T t={TXT.texto} />
      </p>

      <div className="mt-4 grid flex-1 grid-cols-[minmax(0,9rem)_1fr] items-center gap-4 sm:grid-cols-[minmax(0,11rem)_1fr]">
        <svg viewBox="0 0 200 216" aria-hidden className="mapa-galicia w-full">
          {PROVINCIAS.map((p) => (
            <path key={p.id} d={p.d} data-elegida={elegida === p.id ? "" : undefined} onClick={() => setElegida(elegida === p.id ? null : p.id)} />
          ))}
          {provincia ? <circle cx={provincia.x} cy={provincia.y} r={7} className="mapa-punto" /> : null}
        </svg>

        <fieldset className="min-w-0">
          <legend className="text-[14px] font-bold text-marino">
            <T t={TXT.elige} />
          </legend>
          <div className="mt-2 grid gap-1.5">
            {PROVINCIAS.map((p) => {
              const activa = elegida === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={activa}
                  onClick={() => setElegida(activa ? null : p.id)}
                  className={cn("inline-flex min-h-11 items-center gap-2 border px-3 text-left text-[15px] font-medium transition-colors", activa ? "border-marino bg-marino text-white" : "border-linea bg-white text-marino hover:border-marino")}
                >
                  <MapPin aria-hidden className={cn("size-4 shrink-0", activa ? "text-cielo" : "text-marca")} strokeWidth={1.75} />
                  {p.nombre}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <a
        href={enlaceWhatsApp(mensaje)}
        target="_blank"
        rel="noopener noreferrer"
        data-mapa-wa
        className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 bg-marca-oscuro px-5 py-2 text-center text-[14px] font-medium tracking-[0.06em] text-white uppercase transition-colors hover:bg-marino"
      >
        <MessageCircle aria-hidden className="size-4 shrink-0" /> <T t={TXT.pedir} />
        {provincia ? <span className="normal-case">· {provincia.nombre}</span> : null}
      </a>
      <p className="mt-2 text-[13px] leading-snug text-gris">
        <T t={TXT.pendiente} />
      </p>
    </div>
  );
}
