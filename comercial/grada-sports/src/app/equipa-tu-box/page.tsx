import type { Metadata } from "next";
import { Check } from "lucide-react";
import Boton from "@/components/ui/Boton";
import CabeceraServicio from "@/components/bloques/CabeceraServicio";
import CasoCarballino from "@/components/bloques/CasoCarballino";
import FormularioPresupuesto from "@/components/tienda/FormularioPresupuesto";
import TarjetaProducto from "@/components/tienda/TarjetaProducto";
import { ESCENAS, PRODUCTOS } from "@/data/catalogo";

export const metadata: Metadata = {
  title: "Equipa tu box o gimnasio",
  description: "Equipamos boxes de CrossFit y gimnasios funcionales en Galicia desde cero: racks, barras, discos, cardio y suelo. Material y montaje con un solo interlocutor.",
};

const INCLUYE = [
  "Racks, barras, discos y kettlebells",
  "Cardio: remos, bicis de aire y ski",
  "Cajones, balones, cuerdas y trineos",
  "Suelo de caucho y almacenaje",
  "Material y montaje en un solo presupuesto",
];

/** Página para quien abre un box o un gimnasio funcional: es donde Grada más vende. */
export default function PaginaEquipaTuBox() {
  const material = PRODUCTOS.filter((p) => p.box).slice(0, 8);
  return (
    <>
      <CabeceraServicio
        imagen={ESCENAS.hero1}
        posicion="object-[50%_35%]"
        etiqueta="Boxes y gimnasios funcionales"
        titulo="Equipa tu box desde cero"
        texto="¿Abres un box de CrossFit o un gimnasio funcional en Galicia? Dinos los metros que tienes y qué quieres montar. Te preparamos el presupuesto del equipamiento y del montaje."
      >
        <Boton href="#presupuesto" variant="claro">
          Pide presupuesto
        </Boton>
        <Boton href="/categoria/fitness" variant="contorno">
          Ver el material
        </Boton>
      </CabeceraServicio>

      <section aria-labelledby="material-titulo" className="container-page py-12 sm:py-16">
        <h2 id="material-titulo" className="titular text-[28px] sm:text-[36px]">
          Material para tu box
        </h2>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-gris">Una muestra del catálogo de Fitness. Todo va con precio bajo consulta: lo cerramos en tu presupuesto.</p>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4">
          {material.map((p) => (
            <li key={p.slug} className="flex">
              <TarjetaProducto producto={p} className="w-full" />
            </li>
          ))}
        </ul>
      </section>

      <div className="bg-niebla">
        <CasoCarballino />
      </div>

      <section id="presupuesto" className="container-page grid scroll-mt-[var(--header-h)] gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_0.7fr] lg:gap-16">
        <div>
          <h2 className="titular text-[28px] sm:text-[36px]">Pide presupuesto</h2>
          <p className="mt-3 text-[16px] text-gris">Sin compromiso. Cuanto más nos cuentes, más ajustado llega el presupuesto.</p>
          <div className="mt-8">
            <FormularioPresupuesto variante="box" />
          </div>
        </div>
        <aside className="self-start border border-linea bg-hueso p-6 sm:p-7">
          <h2 className="subtitular text-xl">Qué podemos incluir</h2>
          <ul className="mt-5 space-y-3 text-[16px]">
            {INCLUYE.map((texto) => (
              <li key={texto} className="flex items-start gap-2.5">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-marca" /> {texto}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
