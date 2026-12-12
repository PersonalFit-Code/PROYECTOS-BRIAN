import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, Check } from "lucide-react";
import { RejillaNecesidades, RejillaProductos, Seccion } from "@/components/apartado/Bloques";
import PortadaApartado from "@/components/apartado/PortadaApartado";
import CasoCarballino from "@/components/bloques/CasoCarballino";
import FormularioWA from "@/components/tienda/FormularioWA";
import { BotonWA, EnlaceWA } from "@/components/ui/EnlaceWA";
import { CONSULTA, apartadoPorId } from "@/data/apartados";
import { PRODUCTOS } from "@/data/catalogo";
import T, { bi, type Bi } from "@/i18n/T";

export const metadata: Metadata = {
  title: "Equipa tu box o gimnasio",
  description: "Equipamos boxes de CrossFit y gimnasios funcionales en Galicia desde cero: racks, barras, discos, cardio y suelo. Material y montaje con un solo interlocutor.",
};

/**
 * Paquetes por tipo de cliente. NO llevan precio ni cantidades: son el punto de partida de un
 * presupuesto. Lo que entra en cada uno sale de los grupos del catálogo de Grada.
 */
const PAQUETES: { nombre: Bi; para: Bi; incluye: Bi[]; href: string }[] = [
  {
    nombre: bi("Box que empieza", "Box que comeza"),
    para: bi("Para quien abre un box o un gimnasio funcional desde cero.", "Para quen abre un box ou un ximnasio funcional desde cero."),
    incluye: [
      bi("Zona de fuerza: racks, barras y discos", "Zona de forza: racks, barras e discos"),
      bi("Peso libre: kettlebells y mancuernas", "Peso libre: kettlebells e pesas"),
      bi("Funcional: cajones, balones y cuerdas", "Funcional: caixóns, balóns e cordas"),
      bi("Suelo de caucho", "Chan de caucho"),
      bi("Almacenaje para barras y discos", "Almacenaxe para barras e discos"),
    ],
    href: "/categoria/fitness",
  },
  {
    nombre: bi("Sala de colegio", "Sala de colexio"),
    para: bi("Para el gimnasio de un colegio o de una escuela deportiva.", "Para o ximnasio dun colexio ou dunha escola deportiva."),
    incluye: [
      bi("Colchonetas y quitamiedos", "Colchonetas e quitamedos"),
      bi("Espalderas y bancos suecos", "Espaldeiras e bancos suecos"),
      bi("Material de psicomotricidad", "Material de psicomotricidade"),
      bi("Conos, aros y material de entrenamiento", "Conos, aros e material de adestramento"),
      bi("Juegos alternativos y tradicionales", "Xogos alternativos e tradicionais"),
    ],
    href: "/categoria/gimnasia",
  },
  {
    nombre: bi("Pabellón municipal", "Pavillón municipal"),
    para: bi("Para equipar o renovar un pabellón.", "Para equipar ou renovar un pavillón."),
    incluye: [
      bi("Porterías de balonmano y fútbol sala, con sus redes", "Porterías de balonmán e fútbol sala, coas súas redes"),
      bi("Canastas y tableros de baloncesto", "Canastras e taboleiros de baloncesto"),
      bi("Postes de voleibol", "Postes de voleibol"),
      bi("Marcador de pared", "Marcador de parede"),
      bi("Banquillos y cortinas divisorias", "Bancos de xogadores e cortinas divisorias"),
    ],
    href: "/categoria/instalaciones",
  },
];

const TXT = {
  queEquipamos: bi("Qué equipamos", "Que equipamos"),
  queTexto: bi("Cada tarjeta abre esa parte del catálogo.", "Cada tarxeta abre esa parte do catálogo."),
  paquetes: bi("Paquetes por tipo de centro", "Paquetes por tipo de centro"),
  paquetesEtiqueta: bi("Para empezar a hablar", "Para comezar a falar"),
  paquetesTexto: bi(
    "Tres puntos de partida. No llevan precio ni cantidades: las ajustamos a tu espacio en el presupuesto.",
    "Tres puntos de partida. Non levan prezo nin cantidades: axustámolas ao teu espazo no orzamento.",
  ),
  pedirPaquete: bi("Pedir este paquete", "Pedir este paquete"),
  verMaterial: bi("Ver el material", "Ver o material"),
  calculadora: bi("¿No sabes qué te cabe? Calcula una lista con tus metros", "Non sabes que che cabe? Calcula unha lista cos teus metros"),
  material: bi("Material para tu box", "Material para o teu box"),
  materialTexto: bi("Una muestra del catálogo de Fitness. Márcalos y pídelos todos juntos.", "Unha mostra do catálogo de Fitness. Márcaos e pídeos todos xuntos."),
  presupuesto: bi("Pide presupuesto", "Pide orzamento"),
  presupuestoTexto: bi("Sin compromiso. Cuanto más nos cuentes, más ajustado llega el presupuesto.", "Sen compromiso. Canto máis nos contes, máis axustado chega o orzamento."),
};

/** Mini-sitio «Equipa tu box»: para quien abre un box o un gimnasio. Es donde Grada más vende. */
export default function PaginaBox() {
  const apartado = apartadoPorId("box");
  const material = PRODUCTOS.filter((p) => p.box).slice(0, 8);
  return (
    <>
      <PortadaApartado apartado={apartado}>
        <BotonWA mensaje={apartado.mensaje} variant="claro">
          <T t={CONSULTA} />
        </BotonWA>
      </PortadaApartado>

      <Seccion id="que-equipamos" titulo={TXT.queEquipamos} texto={TXT.queTexto}>
        <RejillaNecesidades necesidades={apartado.necesidades} />
      </Seccion>

      <Seccion id="paquetes" titulo={TXT.paquetes} etiqueta={TXT.paquetesEtiqueta} texto={TXT.paquetesTexto} fondo>
        <ul className="grid gap-3 lg:grid-cols-3">
          {PAQUETES.map((p) => (
            <li key={p.nombre.es} className="flex flex-col border border-linea bg-white p-5">
              <h3 className="subtitular text-[22px]">
                <T t={p.nombre} />
              </h3>
              <p className="mt-1 text-[15px] leading-snug text-gris">
                <T t={p.para} />
              </p>
              <ul className="mt-4 flex-1 space-y-2 text-[15px]">
                {p.incluye.map((linea) => (
                  <li key={linea.es} className="flex items-start gap-2.5">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-marca" />
                    <span>
                      <T t={linea} />
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
                <EnlaceWA
                  mensaje={bi(`Hola, me interesa el paquete «${p.nombre.es}». ¿Me preparáis un presupuesto?`, `Ola, interésame o paquete «${p.nombre.gl}». Preparádesme un orzamento?`)}
                  className="inline-flex min-h-11 items-center justify-center bg-marca-oscuro px-4 text-[13px] font-medium tracking-[0.06em] text-white uppercase transition-colors hover:bg-marino"
                >
                  <T t={TXT.pedirPaquete} />
                  <span className="sr-only">
                    : <T t={p.nombre} />
                  </span>
                </EnlaceWA>
                <Link href={p.href} className="inline-flex min-h-11 items-center text-[13px] font-medium tracking-[0.06em] text-marino uppercase underline decoration-gris-claro underline-offset-[6px] hover:decoration-marino">
                  <T t={TXT.verMaterial} />
                  <span className="sr-only">
                    : <T t={p.nombre} />
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/#presupuesto" className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-marca-oscuro underline underline-offset-4">
          <Calculator aria-hidden className="size-5 shrink-0" strokeWidth={1.75} />
          <T t={TXT.calculadora} />
        </Link>
      </Seccion>

      <Seccion id="material" titulo={TXT.material} texto={TXT.materialTexto}>
        <RejillaProductos productos={material} />
      </Seccion>

      <CasoCarballino />

      <Seccion id="presupuesto" titulo={TXT.presupuesto} texto={TXT.presupuestoTexto}>
        <div className="max-w-3xl">
          <FormularioWA formulario="box" />
        </div>
      </Seccion>
    </>
  );
}
