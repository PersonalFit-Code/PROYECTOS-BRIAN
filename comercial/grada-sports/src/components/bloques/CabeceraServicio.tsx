import type { ReactNode } from "react";
import Foto from "@/components/ui/Foto";
import type { Imagen } from "@/data/catalogo";

/** Cabecera de las páginas de servicio: foto a sangre con velo marino, etiqueta, titular y texto. */
export default function CabeceraServicio({ imagen, etiqueta, titulo, texto, children, posicion = "object-center" }: { imagen: Imagen; etiqueta: string; titulo: string; texto: string; children?: ReactNode; posicion?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-marino pt-[var(--header-h)] text-white">
      <div className="absolute inset-0 -z-10">
        <Foto imagen={imagen} alt="" prioridad className={posicion} />
        <div className="absolute inset-0 bg-gradient-to-r from-marino via-marino/85 to-marino/35" />
      </div>
      <div className="container-page py-16 sm:py-24">
        <p className="hero-in etiqueta text-cielo" style={{ ["--i" as string]: 0 }}>
          {etiqueta}
        </p>
        <h1 className="hero-in titular mt-4 max-w-3xl text-[clamp(2.2rem,6vw,4.5rem)]" style={{ ["--i" as string]: 1 }}>
          {titulo}
        </h1>
        <p className="hero-in mt-5 max-w-xl text-[17px] leading-relaxed text-white/90" style={{ ["--i" as string]: 2 }}>
          {texto}
        </p>
        {children ? (
          <div className="hero-in mt-7 flex flex-wrap gap-3" style={{ ["--i" as string]: 3 }}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
