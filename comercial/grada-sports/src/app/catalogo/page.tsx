import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Seccion } from "@/components/apartado/Bloques";
import PortadaApartado from "@/components/apartado/PortadaApartado";
import { BotonWA, EnlaceWA } from "@/components/ui/EnlaceWA";
import Foto from "@/components/ui/Foto";
import { CONSULTA, apartadoPorId } from "@/data/apartados";
import { SECCIONES, TOTAL_CATALOGO } from "@/data/catalogo";
import T, { bi } from "@/i18n/T";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "El catálogo de Grada Sports por secciones: fitness, deportes, gimnasia, instalaciones, entrenamiento, psicomotricidad y ocio. Precio bajo consulta.",
};

const numero = (n: number) => new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(n);

const TXT = {
  secciones: bi("Las secciones", "As seccións"),
  total: bi(`${numero(TOTAL_CATALOGO)} productos en el catálogo completo. En esta demo hay una selección de cada sección.`, `${numero(TOTAL_CATALOGO)} produtos no catálogo completo. Nesta demo hai unha selección de cada sección.`),
  productos: bi("productos", "produtos"),
  noEncuentras: bi("¿No encuentras lo que buscas?", "Non atopas o que buscas?"),
  pregunta: bi("Pregúntanos", "Pregúntanos"),
};

/** Mini-sitio «Catálogo»: las 7 secciones con su foto y cuántos productos tienen. */
export default function PaginaCatalogo() {
  const apartado = apartadoPorId("catalogo");
  return (
    <>
      <PortadaApartado apartado={apartado}>
        <BotonWA mensaje={apartado.mensaje} variant="claro">
          <T t={CONSULTA} />
        </BotonWA>
      </PortadaApartado>

      <Seccion id="secciones" titulo={TXT.secciones} texto={TXT.total}>
        <ul className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {SECCIONES.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/categoria/${s.slug}`} className="group flex h-full flex-col border border-linea bg-white transition-colors hover:border-marino">
                <span className="block aspect-[16/9] overflow-hidden bg-hueso lg:aspect-[2/1]">
                  <Foto imagen={s.imagen} alt="" prioridad={i < 2} className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                </span>
                <span className="flex flex-1 items-end justify-between gap-2 p-3">
                  <span>
                    <span className="subtitular block text-[16px] sm:text-[18px]">{s.nombre}</span>
                    <span className="cifras block text-[13px] text-gris">
                      {numero(s.total)} <T t={TXT.productos} />
                    </span>
                  </span>
                  <ArrowRight aria-hidden className="mb-1 size-4 shrink-0 text-gris transition-transform group-hover:translate-x-1 group-hover:text-marino" />
                </span>
              </Link>
            </li>
          ))}
          <li>
            <EnlaceWA
              mensaje={bi("Hola, busco un producto y no lo encuentro en vuestra web. ¿Me ayudáis?", "Ola, busco un produto e non o atopo na vosa web. Axudádesme?")}
              className="group flex h-full min-h-28 flex-col justify-between bg-marca-oscuro p-3 text-white transition-colors hover:bg-marino"
            >
              <span className="subtitular block text-[16px] sm:text-[18px]">
                <T t={TXT.noEncuentras} />
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.06em] uppercase">
                <MessageCircle aria-hidden className="size-4 shrink-0" /> <T t={TXT.pregunta} />
              </span>
            </EnlaceWA>
          </li>
        </ul>
      </Seccion>
    </>
  );
}
