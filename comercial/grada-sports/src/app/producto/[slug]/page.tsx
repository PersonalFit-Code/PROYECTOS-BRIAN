import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle } from "lucide-react";
import Boton from "@/components/ui/Boton";
import Foto from "@/components/ui/Foto";
import TarjetaProducto from "@/components/tienda/TarjetaProducto";
import { PRECIO, PRODUCTOS, productoPorSlug, productosDe, seccionPorSlug } from "@/data/catalogo";
import { NEGOCIO, enlaceWhatsApp } from "@/data/negocio";

export function generateStaticParams() {
  return PRODUCTOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productoPorSlug((await params).slug);
  return p ? { title: p.nombre, description: `${p.nombre}. ${PRECIO}: pide presupuesto a Grada Sports por WhatsApp.` } : { title: "Producto" };
}

export default async function PaginaProducto({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const producto = productoPorSlug(slug);
  if (!producto) notFound();
  const seccion = seccionPorSlug(producto.seccion)!;
  const deLaSeccion = productosDe(producto.seccion).filter((p) => p.slug !== producto.slug);
  /* Primero los del mismo grupo; si no llegan a cuatro, se completa con el resto de la sección. */
  const relacionados = [...deLaSeccion.filter((p) => p.grupo === producto.grupo), ...deLaSeccion.filter((p) => p.grupo !== producto.grupo)].slice(0, 4);
  const wa = enlaceWhatsApp(`Hola, quiero pedir presupuesto de este producto: ${producto.nombre} (ref. ${producto.id}).`);

  return (
    <>
      <div className="pt-[var(--header-h)]">
        <nav aria-label="Estás aquí" className="container-page pt-6 text-[14px] text-gris">
          <Link href="/" className="underline-offset-4 hover:text-marino hover:underline">
            Inicio
          </Link>{" "}
          /{" "}
          <Link href={`/categoria/${seccion.slug}`} className="underline-offset-4 hover:text-marino hover:underline">
            {seccion.nombre}
          </Link>{" "}
          / <span className="text-marino">{producto.nombre}</span>
        </nav>

        <section className="container-page grid gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-12">
          <div className="relative aspect-square self-start overflow-hidden bg-hueso lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <Foto imagen={producto.foto ?? producto.mini} alt={producto.nombre} prioridad contener className="p-6 mix-blend-multiply sm:p-10" />
          </div>

          <div className="min-w-0 lg:pt-2">
            <p className="etiqueta text-marca-oscuro">
              {producto.subgrupo}
              {producto.marca ? ` · ${producto.marca}` : ""}
            </p>
            <h1 className="titular mt-3 text-3xl sm:text-5xl">{producto.nombre}</h1>
            {/* El resumen suele ser el arranque de la descripción: si ya sale abajo, no se repite. */}
            {producto.resumen && !producto.parrafos[0]?.startsWith(producto.resumen.slice(0, 40)) ? <p className="mt-4 text-[17px] leading-relaxed text-gris">{producto.resumen}</p> : null}

            <div className="mt-6 border-y border-linea py-5">
              <p className="subtitular text-2xl">{PRECIO}</p>
              <p className="mt-1 text-[15px] text-gris">{NEGOCIO.condiciones}. Escríbenos y te pasamos el presupuesto.</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Boton href={wa} target="_blank" size="lg" icon={<MessageCircle aria-hidden />}>
                  Pedir presupuesto por WhatsApp
                </Boton>
              </div>
              <p className="mt-3 text-[14px] text-gris">
                O llama al{" "}
                <a href={NEGOCIO.telefono.tel} className="font-bold text-marca-oscuro underline underline-offset-4">
                  {NEGOCIO.telefono.display}
                </a>
                . Ref. {producto.id}
              </p>
            </div>

            {producto.parrafos.length > 0 || producto.puntos.length > 0 ? (
              <section aria-labelledby="descripcion" className="mt-8">
                <h2 id="descripcion" className="subtitular text-xl">
                  Descripción
                </h2>
                {producto.parrafos.map((texto, i) => (
                  <p key={i} className="mt-3 text-[16px] leading-relaxed text-gris">
                    {texto}
                  </p>
                ))}
                {producto.puntos.length > 0 ? (
                  <ul className="mt-4 space-y-2 text-[16px] text-marino">
                    {producto.puntos.map((punto, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-marca" /> <span className="min-w-0 break-words">{punto}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ) : null}

            {producto.especificaciones.length > 0 ? (
              <section aria-labelledby="especificaciones" className="mt-8">
                <h2 id="especificaciones" className="subtitular text-xl">
                  Especificaciones
                </h2>
                <dl className="mt-3 border-t border-linea text-[15px]">
                  {producto.especificaciones.map(([clave, valor], i) => (
                    <div key={i} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-linea py-2.5">
                      <dt className="font-semibold break-words text-gris">{clave}</dt>
                      <dd className="break-words text-marino">{valor}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            {producto.variantes ? (
              <section aria-labelledby="variantes" className="mt-8">
                <h2 id="variantes" className="subtitular text-xl">
                  Medidas y variantes
                </h2>
                {/* La tabla puede ser más ancha que el móvil: se desliza dentro de su caja, no la página. */}
                <div tabIndex={0} role="group" aria-labelledby="variantes" className="mt-3 max-h-96 overflow-auto border border-linea">
                  <table className="w-full min-w-max border-collapse text-left text-[14px]">
                    <thead>
                      <tr>
                        {producto.variantes.cabeceras.map((c, i) => (
                          <th key={i} scope="col" className="sticky top-0 bg-niebla px-3 py-2 font-bold whitespace-nowrap text-marino">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {producto.variantes.filas.map((fila, i) => (
                        <tr key={i} className="border-t border-linea">
                          {fila.map((celda, j) => (
                            <td key={j} className="px-3 py-2 whitespace-nowrap text-gris">
                              {celda}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}
          </div>
        </section>
      </div>

      {relacionados.length > 0 ? (
        <section className="border-t border-linea">
          <div className="container-page py-12 sm:py-16">
            <h2 className="titular text-2xl sm:text-3xl">También en {seccion.nombre}</h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
              {relacionados.map((p) => (
                <li key={p.slug} className="flex">
                  <TarjetaProducto producto={p} className="w-full" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
