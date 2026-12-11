import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, MessageCircle, Phone, UserRound, Wrench } from "lucide-react";
import Boton from "@/components/ui/Boton";
import Foto from "@/components/ui/Foto";
import Revelar from "@/components/ui/Revelar";
import Carrusel from "@/components/tienda/Carrusel";
import Marquesina from "@/components/tienda/Marquesina";
import CasoCarballino from "@/components/bloques/CasoCarballino";
import { ESCENAS, PRODUCTOS, SECCIONES, TOTAL_CATALOGO, seccionPorSlug } from "@/data/catalogo";
import { NEGOCIO, VENTAJAS } from "@/data/negocio";

const ICONOS_VENTAJAS = [MapPin, Wrench, UserRound];

/**
 * Portada. En la primera pantalla se entiende qué es (equipamiento deportivo), para quién (Galicia)
 * y qué hacer (pedir presupuesto). Después: el box, los destacados, las 7 secciones, instalaciones,
 * concellos y clubes, el caso de O Carballiño, por qué Grada y el contacto.
 */
export default function Portada() {
  const destacados = PRODUCTOS.filter((p) => p.destacado);
  const materialBox = PRODUCTOS.filter((p) => p.box).slice(0, 4);
  const instalaciones = seccionPorSlug("instalaciones")!;

  return (
    <>
      {/* 1 · Foto a sangre con el titular. Es la única imagen con prioridad alta de la página. */}
      <section className="relative isolate mt-[var(--header-h)] flex min-h-[72svh] items-end overflow-hidden bg-marino text-white sm:min-h-[80svh]">
        {/* En pantallas anchas la foto ocupa la parte derecha, hasta el borde: así no se estira tanto. */}
        <div className="absolute inset-0 -z-10 overflow-hidden lg:left-[52%]">
          <Foto imagen={ESCENAS.hero2} alt="" prioridad className="object-[50%_55%] motion-safe:animate-[zoom-lento_12s_var(--ease-out-expo)_both]" />
          <div className="absolute inset-0 bg-gradient-to-t from-marino via-marino/80 to-marino/45 lg:bg-gradient-to-r lg:from-marino lg:via-marino/45 lg:to-marino/10" />
        </div>
        <div className="container-page pt-16 pb-10 sm:pb-16">
          <p className="hero-in etiqueta text-cielo" style={{ ["--i" as string]: 0 }}>
            Material e instalaciones deportivas
          </p>
          <h1 className="hero-in titular mt-3 max-w-4xl text-[clamp(2.3rem,7vw,5rem)]" style={{ ["--i" as string]: 1 }}>
            {NEGOCIO.lema}
          </h1>
          <p className="hero-in mt-4 max-w-xl text-[17px] leading-relaxed text-white/90" style={{ ["--i" as string]: 2 }}>
            {NEGOCIO.presentacion}
          </p>
          <div className="hero-in mt-7 flex flex-wrap gap-3" style={{ ["--i" as string]: 3 }}>
            <Boton href={NEGOCIO.whatsapp} target="_blank" variant="claro" icon={<MessageCircle aria-hidden />}>
              Pide presupuesto
            </Boton>
            <Boton href="#catalogo" variant="contorno">
              Ver el catálogo
            </Boton>
          </div>
        </div>
      </section>

      <Marquesina />

      {/* 2 · Equipa tu box: donde más vende Grada. */}
      <section aria-labelledby="box-titulo" className="bg-niebla">
        <Revelar className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <p data-reveal className="etiqueta text-marca-oscuro">
              Boxes y gimnasios funcionales
            </p>
            <h2 id="box-titulo" data-reveal className="titular mt-3 text-[clamp(2rem,5vw,3.5rem)]">
              Equipa tu box desde cero
            </h2>
            <p data-reveal className="mt-4 max-w-lg text-[16px] leading-relaxed text-gris">
              ¿Abres un box de CrossFit o un gimnasio funcional? Nos dices los metros y qué quieres montar. Te pasamos un presupuesto con el material y el montaje.
            </p>
            <ul data-reveal className="mt-5 space-y-2 text-[16px]">
              {["Racks, barras, discos y kettlebells", "Cardio, cajones, balones y cuerdas", "Suelo de caucho y almacenaje"].map((texto) => (
                <li key={texto} className="flex items-start gap-2.5">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-marca" /> {texto}
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-7">
              <Boton href="/equipa-tu-box" iconRight={<ArrowRight aria-hidden />}>
                Equipa tu box
              </Boton>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {materialBox.map((p) => (
              <li key={p.slug} data-reveal>
                <Link href={`/producto/${p.slug}`} className="group block bg-white p-3">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Foto imagen={p.mini} alt="" contener className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
                  </div>
                  <span className="mt-2 block text-[14px] leading-snug font-bold group-hover:underline group-hover:underline-offset-2">{p.nombre}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Revelar>
      </section>

      {/* 3 · Productos destacados, en carrusel. */}
      <Carrusel titulo="Productos destacados" verTodo="/categoria/fitness" productos={destacados} />

      {/* 4 · Las 7 secciones del catálogo, con su foto. La octava casilla lleva al presupuesto. */}
      <section id="catalogo" aria-labelledby="catalogo-titulo" className="scroll-mt-[var(--header-h)] border-t border-linea">
        <Revelar className="container-page py-12 sm:py-16">
          <h2 id="catalogo-titulo" data-reveal className="titular text-[28px] sm:text-[36px]">
            El catálogo, por secciones
          </h2>
          <p data-reveal className="mt-3 max-w-2xl text-[16px] leading-relaxed text-gris">
            {new Intl.NumberFormat("es-ES", { useGrouping: "always" }).format(TOTAL_CATALOGO)} productos de primeras marcas. {NEGOCIO.condiciones}.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
            {SECCIONES.map((s) => (
              <li key={s.slug} data-reveal>
                <Link href={`/categoria/${s.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden bg-hueso">
                    <Foto imagen={s.imagen} alt="" className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                  </div>
                  <h3 className="subtitular mt-3 text-[20px] group-hover:underline group-hover:underline-offset-4">{s.nombre}</h3>
                  <p className="mt-1 text-[14px] leading-snug text-gris">{s.descripcion}</p>
                </Link>
              </li>
            ))}
            <li data-reveal className="col-span-2 lg:col-span-1">
              <a
                href={NEGOCIO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-h-48 flex-col justify-between bg-marca-oscuro p-6 text-white transition-colors hover:bg-marino"
              >
                <span>
                  <span className="subtitular block text-[22px]">¿No encuentras lo que buscas?</span>
                  <span className="mt-2 block text-[14px] leading-relaxed text-white/85">Aquí solo ves una muestra del catálogo. Dinos qué necesitas y lo miramos.</span>
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-bold">
                  Pregúntanos por WhatsApp <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          </ul>
        </Revelar>
      </section>

      {/* 5 · Instalaciones: pádel, pabellones y suelos. */}
      <section aria-labelledby="instalaciones-titulo" className="bg-marino text-white">
        <Revelar className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div data-reveal className="aspect-[4/3] overflow-hidden">
            <Foto imagen={instalaciones.imagen} alt="Portería de fútbol con su red en un campo de césped" />
          </div>
          <div>
            <p data-reveal className="etiqueta text-cielo">
              Instalaciones
            </p>
            <h2 id="instalaciones-titulo" data-reveal className="titular mt-3 text-[clamp(2rem,5vw,3.5rem)]">
              Pádel, pabellones y suelos deportivos
            </h2>
            <p data-reveal className="mt-4 max-w-lg text-[16px] leading-relaxed text-white/90">
              Moqueta para pistas de pádel, suelos de pabellón, porterías, redes y canastas. Te lo dejamos instalado.
            </p>
            <ul data-reveal className="mt-6 grid gap-2 sm:grid-cols-3">
              {["Pistas de pádel", "Pabellones", "Suelos"].map((texto) => (
                <li key={texto} className="border border-white/25 px-4 py-3 text-[15px] font-bold">
                  {texto}
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-7">
              <Boton href="/instalaciones" variant="claro" iconRight={<ArrowRight aria-hidden />}>
                Ver instalaciones
              </Boton>
            </div>
          </div>
        </Revelar>
      </section>

      {/* 6 · Concellos y clubes. */}
      <section aria-labelledby="concellos-titulo">
        <Revelar className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="lg:order-2">
            <div data-reveal className="aspect-[4/3] overflow-hidden bg-hueso">
              <Foto imagen={ESCENAS.hero3} alt="Colchoneta de salto de altura en una pista de atletismo" />
            </div>
          </div>
          <div>
            <p data-reveal className="etiqueta text-marca-oscuro">
              Concellos y clubes
            </p>
            <h2 id="concellos-titulo" data-reveal className="titular mt-3 text-[clamp(2rem,5vw,3.5rem)]">
              Para el pabellón, el campo y la escuela deportiva
            </h2>
            <p data-reveal className="mt-4 max-w-lg text-[16px] leading-relaxed text-gris">
              Trabajamos con clubes y con concellos pequeños. Nos dices qué necesita la instalación y te mandamos un presupuesto por escrito.
            </p>
            <ul data-reveal className="mt-5 space-y-2 text-[16px]">
              {["Porterías, redes, canastas y marcadores", "Material para entrenar equipos", "Gimnasia, psicomotricidad y juegos para colegios"].map((texto) => (
                <li key={texto} className="flex items-start gap-2.5">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-marca" /> {texto}
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-7">
              <Boton href="/instalaciones#presupuesto" variant="secundario" iconRight={<ArrowRight aria-hidden />}>
                Pedir presupuesto
              </Boton>
            </div>
          </div>
        </Revelar>
      </section>

      {/* 7 · El caso real de O Carballiño (hueco hasta tener fotos). */}
      <div className="bg-niebla">
        <CasoCarballino />
      </div>

      {/* 8 · Por qué Grada Sports. */}
      <section aria-labelledby="porque-titulo">
        <Revelar className="container-page py-12 sm:py-16">
          <h2 id="porque-titulo" data-reveal className="titular text-[clamp(2rem,5vw,3.5rem)]">
            Por qué Grada Sports
          </h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {VENTAJAS.map((v, i) => {
              const Icono = ICONOS_VENTAJAS[i]!;
              return (
                <li key={v.titulo} data-reveal className="border border-linea p-6">
                  <Icono aria-hidden className="size-7 text-marca" strokeWidth={1.75} />
                  <h3 className="subtitular mt-4 text-[22px]">{v.titulo}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-gris">{v.texto}</p>
                </li>
              );
            })}
          </ul>
        </Revelar>
      </section>

      {/* 9 · Franja final con el contacto. */}
      <section aria-labelledby="contacto-titulo" className="bg-marca-oscuro text-white">
        <div className="container-page grid gap-8 py-12 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h2 id="contacto-titulo" className="titular text-[clamp(2rem,5vw,3.5rem)]">
              Cuéntanos tu proyecto
            </h2>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-white">Escríbenos por WhatsApp y te preparamos el presupuesto. {NEGOCIO.condiciones}.</p>
            <div className="mt-6">
              <Boton href={NEGOCIO.whatsapp} target="_blank" variant="claro" size="lg" icon={<MessageCircle aria-hidden />}>
                Pide presupuesto por WhatsApp
              </Boton>
            </div>
          </div>
          <ul className="text-[17px] font-bold">
            <li>
              <a href={NEGOCIO.telefono.tel} className="flex min-h-12 items-center gap-3 underline-offset-4 hover:underline">
                <Phone aria-hidden className="size-5" /> {NEGOCIO.telefono.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${NEGOCIO.email}`} className="flex min-h-12 items-center gap-3 underline-offset-4 hover:underline">
                <Mail aria-hidden className="size-5" /> {NEGOCIO.email}
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
