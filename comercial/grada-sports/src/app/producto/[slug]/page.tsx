import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Users } from "lucide-react";
import BotonLista from "@/components/tienda/BotonLista";
import TarjetaProducto from "@/components/tienda/TarjetaProducto";
import { BotonWA } from "@/components/ui/EnlaceWA";
import Foto from "@/components/ui/Foto";
import { CONSULTA } from "@/data/apartados";
import { PRECIO, PRODUCTOS, productoPorSlug, productosDe, seccionPorSlug } from "@/data/catalogo";
import { NEGOCIO, PENDIENTE, mensajeProductoBi } from "@/data/negocio";
import T, { bi } from "@/i18n/T";
import { PUBLICOS, fichaTecnica, paraQuienVale } from "@/lib/ficha";

export function generateStaticParams() {
  return PRODUCTOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productoPorSlug((await params).slug);
  return p ? { title: p.nombre, description: `${p.nombre}. ${PRECIO}: pide presupuesto a Grada Sports por WhatsApp.` } : { title: "Producto" };
}

const TXT = {
  catalogo: bi("Catálogo", "Catálogo"),
  escribe: bi("Escríbenos y te pasamos el presupuesto.", "Escríbenos e pasámosche o orzamento."),
  queEs: bi("Qué es", "Que é"),
  sinDescripcion: bi(`Descripción: ${PENDIENTE}`, `Descrición: ${PENDIENTE}`),
  medidas: bi("Medidas, peso y material", "Medidas, peso e material"),
  medidasNota: bi("Tal como salen en el catálogo del fabricante.", "Tal como saen no catálogo do fabricante."),
  filaMedidas: bi("Medidas", "Medidas"),
  filaPeso: bi("Peso", "Peso"),
  filaMaterial: bi("Material", "Material"),
  paraQuien: bi("Para quién vale", "Para quen vale"),
  paraQuienNota: bi(
    "Orientativo, según la categoría del producto. Si dudas de si encaja en tu caso, pregúntanos.",
    "Orientativo, segundo a categoría do produto. Se dubidas de se encaixa no teu caso, pregúntanos.",
  ),
  especificaciones: bi("Otras especificaciones", "Outras especificacións"),
  variantes: bi("Variantes del catálogo", "Variantes do catálogo"),
  variantesNota: bi("Tabla del catálogo del fabricante, tal cual.", "Táboa do catálogo do fabricante, tal cal."),
  tambien: bi("También en", "Tamén en"),
};

/**
 * Ficha de producto completa: qué es, medidas, para quién vale y la consulta por WhatsApp.
 * Todo sale del catálogo de Grada. Lo que el catálogo no trae se rotula `[DATO PENDIENTE]`:
 * no se inventan medidas, pesos, precios ni plazos.
 */
export default async function PaginaProducto({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const producto = productoPorSlug(slug);
  if (!producto) notFound();
  const seccion = seccionPorSlug(producto.seccion)!;
  const deLaSeccion = productosDe(producto.seccion).filter((p) => p.slug !== producto.slug);
  /* Primero los del mismo grupo; si no llegan a cuatro, se completa con el resto de la sección. */
  const relacionados = [...deLaSeccion.filter((p) => p.grupo === producto.grupo), ...deLaSeccion.filter((p) => p.grupo !== producto.grupo)].slice(0, 4);
  const ficha = fichaTecnica(producto);
  const publicos = paraQuienVale(producto);
  /* El resumen suele ser el arranque de la descripción: si ya sale abajo, no se repite. */
  const conResumen = producto.resumen && !producto.parrafos[0]?.startsWith(producto.resumen.slice(0, 40));
  const sinDescripcion = !conResumen && producto.parrafos.length === 0 && producto.puntos.length === 0;
  const fila = "grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-linea py-2.5";
  const pendiente = <span className="font-bold text-marino">{PENDIENTE}</span>;

  return (
    <>
      <div className="pt-[var(--header-h)]">
        <nav aria-label="Estás aquí" className="container-page pt-5 text-[14px] text-gris">
          <Link href="/catalogo" className="underline-offset-4 hover:text-marino hover:underline">
            <T t={TXT.catalogo} />
          </Link>{" "}
          /{" "}
          <Link href={`/categoria/${seccion.slug}`} className="underline-offset-4 hover:text-marino hover:underline">
            {seccion.nombre}
          </Link>{" "}
          / <span className="text-marino">{producto.nombre}</span>
        </nav>

        <article className="container-page grid gap-8 py-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-10">
          <div className="relative aspect-square self-start overflow-hidden bg-hueso lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <Foto imagen={producto.foto ?? producto.mini} alt={producto.nombre} prioridad contener className="p-6 mix-blend-multiply sm:p-10" />
          </div>

          <div className="min-w-0 lg:pt-2">
            <p className="etiqueta text-marca-oscuro">
              {producto.subgrupo}
              {producto.marca ? ` · ${producto.marca}` : ""}
            </p>
            <h1 className="titular mt-3 text-3xl sm:text-5xl">{producto.nombre}</h1>

            <div className="mt-6 border-y border-linea py-5">
              <p className="subtitular text-2xl">
                <T t={NEGOCIO.precio} />
              </p>
              <p className="mt-1 text-[15px] text-gris">
                <T t={NEGOCIO.condiciones} />. <T t={TXT.escribe} />
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <BotonWA mensaje={mensajeProductoBi(producto)} size="lg">
                  <T t={CONSULTA} />
                </BotonWA>
                <BotonLista grande producto={{ id: producto.id, nombre: producto.nombre, slug: producto.slug }} />
              </div>
              <p className="mt-3 text-[14px] text-gris">Ref. {producto.id}</p>
            </div>

            <section aria-labelledby="que-es" className="mt-8">
              <h2 id="que-es" className="subtitular text-xl">
                <T t={TXT.queEs} />
              </h2>
              {conResumen ? <p className="mt-3 text-[16px] leading-relaxed text-gris">{producto.resumen}</p> : null}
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
              {sinDescripcion ? (
                <p className="mt-3 text-[16px] font-bold text-marino">
                  <T t={TXT.sinDescripcion} />
                </p>
              ) : null}
            </section>

            <section aria-labelledby="medidas" className="mt-8">
              <h2 id="medidas" className="subtitular text-xl">
                <T t={TXT.medidas} />
              </h2>
              <p className="mt-1 text-[14px] text-gris">
                <T t={TXT.medidasNota} />
              </p>
              <dl data-ficha-medidas className="mt-3 border-t border-linea text-[15px]">
                {ficha.medidas.length > 0 ? (
                  ficha.medidas.map(([clave, valor], i) => (
                    <div key={i} className={fila}>
                      <dt className="font-semibold break-words text-gris">{clave}</dt>
                      <dd className="break-words text-marino">{valor}</dd>
                    </div>
                  ))
                ) : (
                  <div className={fila}>
                    <dt className="font-semibold text-gris">
                      <T t={TXT.filaMedidas} />
                    </dt>
                    <dd>{pendiente}</dd>
                  </div>
                )}
                <div className={fila}>
                  <dt className="font-semibold text-gris">
                    <T t={TXT.filaPeso} />
                  </dt>
                  <dd className="break-words text-marino">{ficha.peso ?? pendiente}</dd>
                </div>
                <div className={fila}>
                  <dt className="font-semibold text-gris">
                    <T t={TXT.filaMaterial} />
                  </dt>
                  <dd className="break-words text-marino">{ficha.material ?? pendiente}</dd>
                </div>
              </dl>
            </section>

            <section aria-labelledby="para-quien" className="mt-8 border border-linea bg-niebla p-4 sm:p-5">
              <h2 id="para-quien" className="subtitular flex items-center gap-2 text-xl">
                <Users aria-hidden className="size-5 shrink-0 text-marca-oscuro" strokeWidth={1.75} />
                <T t={TXT.paraQuien} />
              </h2>
              <ul data-para-quien className="mt-3 flex flex-wrap gap-2">
                {publicos.map((p) => (
                  <li key={p} className="inline-flex min-h-9 items-center bg-marino px-3 text-[14px] font-medium text-white">
                    <T t={PUBLICOS[p]} />
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[14px] leading-snug text-gris">
                <T t={TXT.paraQuienNota} />
              </p>
            </section>

            {ficha.otras.length > 0 ? (
              <section aria-labelledby="especificaciones" className="mt-8">
                <h2 id="especificaciones" className="subtitular text-xl">
                  <T t={TXT.especificaciones} />
                </h2>
                <dl className="mt-3 border-t border-linea text-[15px]">
                  {ficha.otras.map(([clave, valor], i) => (
                    <div key={i} className={fila}>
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
                  <T t={TXT.variantes} />
                </h2>
                <p className="mt-1 text-[14px] text-gris">
                  <T t={TXT.variantesNota} />
                </p>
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
                      {producto.variantes.filas.map((filaTabla, i) => (
                        <tr key={i} className="border-t border-linea">
                          {filaTabla.map((celda, j) => (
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
        </article>
      </div>

      {relacionados.length > 0 ? (
        <section className="border-t border-linea" aria-labelledby="relacionados">
          <div className="container-page py-10 sm:py-12">
            <h2 id="relacionados" className="titular text-2xl sm:text-3xl">
              <T t={TXT.tambien} /> {seccion.nombre}
            </h2>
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
