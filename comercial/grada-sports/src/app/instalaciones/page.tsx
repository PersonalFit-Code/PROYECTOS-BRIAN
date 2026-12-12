import type { Metadata } from "next";
import { RejillaNecesidades, RejillaProductos, Seccion } from "@/components/apartado/Bloques";
import PortadaApartado from "@/components/apartado/PortadaApartado";
import FormularioWA from "@/components/tienda/FormularioWA";
import { BotonWA } from "@/components/ui/EnlaceWA";
import { CONSULTA, apartadoPorId } from "@/data/apartados";
import { productosDe } from "@/data/catalogo";
import T, { bi } from "@/i18n/T";

export const metadata: Metadata = {
  title: "Instalaciones deportivas",
  description: "Pistas de pádel, pabellones, suelos deportivos, porterías, redes y canastas en Galicia. Para clubes y concellos. Pide presupuesto a Grada Sports.",
};

const TXT = {
  que: bi("Qué instalamos", "Que instalamos"),
  queTexto: bi("Sin medidas ni plazos aquí: van en tu presupuesto.", "Sen medidas nin prazos aquí: van no teu orzamento."),
  fotoEtiqueta: bi("Lo más rápido", "O máis rápido"),
  foto: bi("Mándame una foto de tu espacio", "Mándame unha foto do teu espazo"),
  fotoTexto: bi(
    "Con una foto y cuatro medidas ya te podemos orientar. Rellena esto y adjunta la foto en el chat.",
    "Cunha foto e catro medidas xa te podemos orientar. Enche isto e adxunta a foto no chat.",
  ),
  material: bi("Material de instalaciones", "Material de instalacións"),
  materialTexto: bi("Una muestra de la sección. Todo va con precio bajo consulta.", "Unha mostra da sección. Todo vai con prezo baixo consulta."),
};

/** Mini-sitio «Instalaciones»: pádel, pabellones, suelos, porterías y redes. */
export default function PaginaInstalaciones() {
  const apartado = apartadoPorId("instalaciones");
  return (
    <>
      <PortadaApartado apartado={apartado}>
        <BotonWA mensaje={apartado.mensaje} variant="claro">
          <T t={CONSULTA} />
        </BotonWA>
      </PortadaApartado>

      <Seccion id="que-instalamos" titulo={TXT.que} texto={TXT.queTexto}>
        <RejillaNecesidades necesidades={apartado.necesidades} />
      </Seccion>

      <Seccion id="foto" titulo={TXT.foto} etiqueta={TXT.fotoEtiqueta} texto={TXT.fotoTexto} fondo>
        <div className="max-w-3xl border border-linea bg-white p-4 sm:p-6">
          <FormularioWA formulario="foto" />
        </div>
      </Seccion>

      <Seccion id="material" titulo={TXT.material} texto={TXT.materialTexto}>
        <RejillaProductos productos={productosDe("instalaciones").slice(0, 8)} />
      </Seccion>
    </>
  );
}
