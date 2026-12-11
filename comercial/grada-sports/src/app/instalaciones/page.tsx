import type { Metadata } from "next";
import Boton from "@/components/ui/Boton";
import CabeceraServicio from "@/components/bloques/CabeceraServicio";
import FormularioPresupuesto from "@/components/tienda/FormularioPresupuesto";
import TarjetaProducto from "@/components/tienda/TarjetaProducto";
import { productosDe, seccionPorSlug } from "@/data/catalogo";

export const metadata: Metadata = {
  title: "Instalaciones deportivas",
  description: "Pistas de pádel, pabellones, suelos deportivos, porterías, redes y canastas en Galicia. Para clubes y concellos. Pide presupuesto a Grada Sports.",
};

/* Lo que Laura dijo que instala. Sin medidas, plazos ni precios: van en el presupuesto. */
const TIPOS = [
  { titulo: "Pistas de pádel", texto: "Moqueta de la pista, redes y postes." },
  { titulo: "Pabellones", texto: "Suelo del pabellón, canastas, porterías y marcadores." },
  { titulo: "Suelos deportivos", texto: "Suelos para pabellones, salas y gimnasios." },
  { titulo: "Porterías", texto: "Fútbol 11, fútbol 7, balonmano y fútbol sala." },
  { titulo: "Redes", texto: "De portería, de pádel, de voleibol y de protección." },
];

export default function PaginaInstalaciones() {
  const seccion = seccionPorSlug("instalaciones")!;
  const material = productosDe("instalaciones").slice(0, 8);
  return (
    <>
      <CabeceraServicio
        imagen={seccion.imagen}
        etiqueta="Clubes, concellos y centros deportivos"
        titulo="Instalaciones deportivas en Galicia"
        texto="Pádel, pabellones, suelos, porterías y redes. Nos cuentas qué instalación tienes o quieres montar y te preparamos el presupuesto del material y del montaje."
      >
        <Boton href="#presupuesto" variant="claro">
          Pide presupuesto
        </Boton>
        <Boton href="/categoria/instalaciones" variant="contorno">
          Ver el catálogo
        </Boton>
      </CabeceraServicio>

      <section aria-labelledby="tipos-titulo" className="bg-niebla">
        <div className="container-page py-12 sm:py-16">
          <h2 id="tipos-titulo" className="titular text-[28px] sm:text-[36px]">
            Qué instalamos
          </h2>
          <ol className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {TIPOS.map((t, i) => (
              <li key={t.titulo} className="bg-white p-5">
                <span aria-hidden className="text-[13px] font-bold text-marca-oscuro">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="subtitular mt-2 text-[20px]">{t.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-gris">{t.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="material-titulo" className="container-page py-12 sm:py-16">
        <h2 id="material-titulo" className="titular text-[28px] sm:text-[36px]">
          Material de instalaciones
        </h2>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-gris">
          Una muestra de los {seccion.total.toLocaleString("es-ES")} productos de la sección. Todo va con precio bajo consulta.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4">
          {material.map((p) => (
            <li key={p.slug} className="flex">
              <TarjetaProducto producto={p} className="w-full" />
            </li>
          ))}
        </ul>
      </section>

      <section id="presupuesto" className="scroll-mt-[var(--header-h)] border-t border-linea">
        <div className="container-page py-12 sm:py-16">
          <div className="max-w-4xl">
          <h2 className="titular text-[28px] sm:text-[36px]">Pide presupuesto para tu instalación</h2>
          <p className="mt-3 text-[16px] text-gris">Sin compromiso. Si eres un club o un concello, dinos también para qué pista, campo o pabellón es.</p>
          <div className="mt-8">
            <FormularioPresupuesto variante="instalaciones" />
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
