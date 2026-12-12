import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Apartado } from "@/data/apartados";
import T from "@/i18n/T";

/**
 * Portada de un apartado (mini-sitio): foto desenfocada con velo marino, titular y los subapartados
 * en botones de cristal. Entra escalonada con `.hero-in` (CSS, sin JavaScript; con «reducir
 * movimiento» no hay animación). Es baja a propósito: el contenido asoma sin hacer scroll.
 */
export default function PortadaApartado({ apartado, children }: { apartado: Apartado; children?: ReactNode }) {
  const paso = (i: number) => ({ ["--i" as string]: i });
  return (
    <section className="portada-apartado" aria-labelledby="apartado-titulo">
      <div className="portada-fondo" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={apartado.fondo} alt="" width={680} height={680} fetchPriority="high" decoding="async" />
      </div>
      <div className="container-page py-9 sm:py-12 lg:py-14">
        <p className="hero-in etiqueta text-cielo" style={paso(0)}>
          <T t={apartado.etiqueta} />
        </p>
        <h1 id="apartado-titulo" className="hero-in titular mt-3 max-w-4xl text-[clamp(2.1rem,5.4vw,4.25rem)]" style={paso(1)}>
          <T t={apartado.titulo} />
        </h1>
        <p className="hero-in mt-4 max-w-xl text-[17px] leading-relaxed text-white/90" style={paso(2)}>
          <T t={apartado.texto} />
        </p>
        {children ? (
          <div className="hero-in mt-6 flex flex-wrap gap-3" style={paso(3)}>
            {children}
          </div>
        ) : null}
        <nav aria-label={apartado.nombre.es} className="hero-in mt-6" style={paso(4)}>
          <ul className="flex flex-wrap gap-2">
            {apartado.subapartados.map((s) => {
              const ancla = s.href.includes("#");
              return (
                <li key={s.href}>
                  <Link href={s.href} className="cristal inline-flex min-h-11 items-center gap-2 px-3.5 text-[13px] font-medium tracking-[0.04em] transition-colors">
                    <T t={s.nombre} />
                    {ancla ? <ArrowDown aria-hidden className="size-3.5 shrink-0 text-cielo" /> : <ArrowRight aria-hidden className="size-3.5 shrink-0 text-cielo" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
