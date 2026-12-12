import Link from "next/link";
import { ArrowDown, ChevronDown } from "lucide-react";
import { ICONO_APARTADO } from "@/components/apartado/iconos";
import Asistente from "@/components/asistente/Asistente";
import IntroLogo from "@/components/inicio/IntroLogo";
import MapaGalicia from "@/components/inicio/MapaGalicia";
import MenuMovil from "@/components/inicio/MenuMovil";
import SelectorIdioma from "@/components/layout/SelectorIdioma";
import ListaPresupuesto from "@/components/tienda/ListaPresupuesto";
import Logotipo from "@/components/ui/Logotipo";
import { APARTADOS } from "@/data/apartados";
import { FAQ } from "@/data/faq";
import { NEGOCIO } from "@/data/negocio";
import T, { bi } from "@/i18n/T";

const TXT = {
  apartados: bi("Apartados", "Apartados"),
  bajar: bi("Pide presupuesto aquí abajo", "Pide orzamento aquí abaixo"),
  asistenteEtiqueta: bi("Presupuesto en dos minutos", "Orzamento en dous minutos"),
  asistenteTitulo: bi("Dinos qué necesitas", "Dinos que precisas"),
  faqEtiqueta: bi("Antes de escribirnos", "Antes de escribirnos"),
  faqTitulo: bi("Preguntas frecuentes", "Preguntas frecuentes"),
};

/**
 * PORTADA · poco scroll.
 *  1. Una pantalla: foto de fondo, cuatro botones de cristal (cada uno lleva a la página de su
 *     apartado) y el logotipo en grande, con su animación de entrada la primera vez de la sesión.
 *  2. Debajo, SOLO tres bloques compactos: el asistente que presupuesta, el mapa de Galicia y las
 *     preguntas frecuentes. Nada más.
 * Sin teléfono ni WhatsApp arriba: el contacto es el botón flotante (layout.tsx).
 */
export default function Portada() {
  return (
    <>
      <section className="portada" aria-label="Grada Sports">
        {/* Foto de fondo, desenfocada y con velo marino: es lo que se ve a través del cristal. */}
        <div className="portada-fondo" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/escenas/hero1.webp" alt="" width={800} height={800} fetchPriority="high" decoding="async" />
        </div>

        <div className="intro-despues container-page pt-2 pb-2 lg:pt-4">
          <div className="flex items-center justify-between gap-2 md:justify-end">
            <MenuMovil />
            <div className="flex items-center gap-2">
              <ListaPresupuesto sobreFoto />
              <span className="hidden md:contents">
                <SelectorIdioma sobreFoto />
              </span>
            </div>
          </div>
          <nav aria-label="Apartados" className="mt-3 hidden md:block lg:mt-1">
            <ul className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
              {APARTADOS.map((a) => {
                const Icono = ICONO_APARTADO[a.id];
                return (
                  <li key={a.id}>
                    <Link
                      href={a.ruta}
                      className="cristal-fino inline-flex h-10 items-center gap-2 px-4 text-[11px] font-medium tracking-[0.16em] whitespace-nowrap uppercase sm:px-5 sm:text-[12px]"
                    >
                      <Icono aria-hidden className="size-3.5 shrink-0 text-cielo" strokeWidth={1.5} />
                      <T t={a.nombre} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="portada-logo">
          <h1 className="flex flex-col items-center text-center text-white">
            <Logotipo animado className="portada-logotipo" />
            <span className="sr-only">Grada Sports: </span>
            <span className="intro-despues portada-lema block font-medium tracking-[0.06em] text-white uppercase">
              <T t={NEGOCIO.lema} />
            </span>
          </h1>
          <a href="#presupuesto" className="intro-despues mt-5 inline-flex min-h-11 items-center gap-2 text-[14px] font-medium tracking-[0.06em] text-white uppercase underline-offset-4 hover:underline">
            <T t={TXT.bajar} /> <ArrowDown aria-hidden className="size-4" />
          </a>
        </div>
        <IntroLogo />
      </section>

      {/* Los tres bloques. Fondo liso: el cristal se queda en los controles de arriba. */}
      <div className="bg-hueso">
        <div id="presupuesto" className="container-page grid scroll-mt-2 gap-4 py-8 sm:py-10 lg:grid-cols-[1.35fr_1fr] lg:gap-x-5">
          <header className="lg:col-span-2">
            <p className="etiqueta text-marca-oscuro">
              <T t={TXT.asistenteEtiqueta} />
            </p>
            <h2 id="asistente-titulo" className="titular mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)]">
              <T t={TXT.asistenteTitulo} />
            </h2>
          </header>

          <section aria-labelledby="asistente-titulo">
            <Asistente />
          </section>

          <section id="mapa" aria-label="Galicia" className="scroll-mt-4">
            <MapaGalicia />
          </section>

          <section id="faq" aria-labelledby="faq-titulo" className="scroll-mt-4 lg:col-span-2 lg:mt-4">
            <p className="etiqueta text-marca-oscuro">
              <T t={TXT.faqEtiqueta} />
            </p>
            <h2 id="faq-titulo" className="titular mt-2 text-[clamp(1.75rem,3.4vw,2.5rem)]">
              <T t={TXT.faqTitulo} />
            </h2>
            {/* `name` compartido: el navegador deja abierta solo una respuesta a la vez, sin JavaScript. */}
            <div className="mt-4 grid items-start gap-2 lg:grid-cols-2">
              {FAQ.map((f) => (
                <details key={f.pregunta.es} name="faq" className="faq border border-linea bg-white">
                  <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-[16px] font-extrabold text-marino">
                    <span>
                      <T t={f.pregunta} />
                    </span>
                    <ChevronDown aria-hidden className="faq-flecha size-5 shrink-0 text-marca-oscuro" />
                  </summary>
                  <p className="px-4 pb-4 text-[15px] leading-relaxed text-gris">
                    <T t={f.respuesta} />
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
