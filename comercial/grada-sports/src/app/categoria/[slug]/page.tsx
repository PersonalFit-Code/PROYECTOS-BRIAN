import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Catalogo from "@/components/tienda/Catalogo";
import Foto from "@/components/ui/Foto";
import { SECCIONES, productosDe, seccionPorSlug } from "@/data/catalogo";
import T, { bi } from "@/i18n/T";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return SECCIONES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = seccionPorSlug((await params).slug);
  return s ? { title: s.nombre, description: `${s.descripcion} Precio bajo consulta: pide presupuesto a Grada Sports.` } : { title: "Catálogo" };
}

/** Una sección del catálogo. El nombre y la descripción salen del catálogo y no se traducen. */
export default async function PaginaCategoria({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const seccion = seccionPorSlug(slug);
  if (!seccion) notFound();

  return (
    <>
      <section className="border-b border-linea bg-niebla pt-[var(--header-h)] text-marino">
        <div className="container-page grid items-center gap-8 py-8 sm:py-10 md:grid-cols-[1fr_auto]">
          <div>
            <nav aria-label="Estás aquí" className="text-[14px] text-gris">
              <Link href="/catalogo" className="underline-offset-4 hover:text-marino hover:underline">
                <T t={bi("Catálogo", "Catálogo")} />
              </Link>{" "}
              / <span className="text-marino">{seccion.nombre}</span>
            </nav>
            <h1 className="titular mt-4 text-4xl sm:text-6xl">{seccion.nombre}</h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-gris">{seccion.descripcion}</p>
          </div>
          <div className="hidden aspect-[4/3] w-64 overflow-hidden md:block lg:w-80">
            <Foto imagen={seccion.imagen} alt="" prioridad />
          </div>
        </div>
        {/* Saltar entre secciones sin volver al menú. */}
        <nav aria-label="Secciones del catálogo" className="border-t border-linea bg-white">
          <ul className="container-page no-scrollbar flex gap-6 overflow-x-auto">
            {SECCIONES.map((s) => (
              <li key={s.slug} className="shrink-0">
                <Link
                  href={`/categoria/${s.slug}`}
                  aria-current={s.slug === slug ? "page" : undefined}
                  className={cn("inline-flex h-12 items-center border-b-[3px] text-[14px] font-semibold transition-colors", s.slug === slug ? "border-marca text-marino" : "border-transparent text-gris hover:text-marino")}
                >
                  {s.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <section className="container-page py-8 sm:py-12">
        <Catalogo productos={productosDe(seccion.slug)} grupos={seccion.grupos} total={seccion.total} />
      </section>
    </>
  );
}
