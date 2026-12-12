import type { Metadata } from "next";
import { FileText, ScrollText } from "lucide-react";
import { RejillaNecesidades, Seccion } from "@/components/apartado/Bloques";
import PortadaApartado from "@/components/apartado/PortadaApartado";
import FormularioWA from "@/components/tienda/FormularioWA";
import { BotonWA } from "@/components/ui/EnlaceWA";
import { apartadoPorId } from "@/data/apartados";
import { PENDIENTE } from "@/data/negocio";
import T, { bi, type Bi } from "@/i18n/T";

export const metadata: Metadata = {
  title: "Concellos, clubes y colegios",
  description: "Material deportivo para pabellones municipales, clubes y colegios de Galicia. Fichas técnicas y presupuesto por escrito. Grada Sports.",
};

const TXT = {
  cta: bi("Pide presupuesto por escrito", "Pide orzamento por escrito"),
  para: bi("Para quién", "Para quen"),
  paraTexto: bi("Cada tarjeta abre esa parte del catálogo.", "Cada tarxeta abre esa parte do catálogo."),
  doc: bi("Fichas técnicas y presupuesto formal", "Fichas técnicas e orzamento formal"),
  docEtiqueta: bi("Para el expediente", "Para o expediente"),
  docTexto: bi("Lo que te mandamos por escrito para que lo puedas tramitar.", "O que che mandamos por escrito para que o poidas tramitar."),
  pasos: bi("Pasos de compra", "Pasos de compra"),
  pasosTexto: bi("Así va un pedido de un concello, un club o un colegio.", "Así vai un pedido dun concello, un club ou un colexio."),
  form: bi("Pide presupuesto por escrito", "Pide orzamento por escrito"),
  formTexto: bi("Rellena esto y te contestamos con el presupuesto.", "Enche isto e contestámosche co orzamento."),
  falta: bi("Falta confirmar", "Falta confirmar"),
};

/* Lo que se sabe (material y montaje en un presupuesto, fichas del catálogo) va afirmado. Lo que
   hay que preguntar a Laura va con el marcador visible. Nada de normativa ni plazos inventados. */
const DOCUMENTOS: { icono: typeof FileText; titulo: Bi; texto: Bi; pendiente: Bi }[] = [
  {
    icono: FileText,
    titulo: bi("Fichas técnicas", "Fichas técnicas"),
    texto: bi(
      "Cada producto del catálogo tiene su ficha con descripción, materiales y medidas cuando el fabricante las da. Te las mandamos junto al presupuesto.",
      "Cada produto do catálogo ten a súa ficha con descrición, materiais e medidas cando o fabricante as dá. Mandámoschas xunto ao orzamento.",
    ),
    pendiente: bi(`Certificados y normativa que acompañan a cada producto: ${PENDIENTE}`, `Certificados e normativa que acompañan a cada produto: ${PENDIENTE}`),
  },
  {
    icono: ScrollText,
    titulo: bi("Presupuesto formal", "Orzamento formal"),
    texto: bi(
      "Un presupuesto por escrito, con el material y el montaje en el mismo documento y un solo interlocutor.",
      "Un orzamento por escrito, co material e a montaxe no mesmo documento e un só interlocutor.",
    ),
    pendiente: bi(
      `Validez del presupuesto, datos fiscales y factura electrónica para la administración: ${PENDIENTE}`,
      `Validez do orzamento, datos fiscais e factura electrónica para a administración: ${PENDIENTE}`,
    ),
  },
];

const PASOS: { titulo: Bi; texto: Bi }[] = [
  { titulo: bi("Nos cuentas qué necesitas", "Cóntasnos que precisas"), texto: bi("Por WhatsApp o con el formulario de abajo.", "Por WhatsApp ou co formulario de abaixo.") },
  { titulo: bi("Vemos el espacio", "Vemos o espazo"), texto: bi("Si hace falta, vamos a verlo y medimos.", "Se fai falta, imos velo e medimos.") },
  { titulo: bi("Presupuesto por escrito", "Orzamento por escrito"), texto: bi("Con las fichas técnicas del material.", "Coas fichas técnicas do material.") },
  { titulo: bi("Pedido", "Pedido"), texto: bi(`Cómo se formaliza y qué documentación aportáis: ${PENDIENTE}`, `Como se formaliza e que documentación achegades: ${PENDIENTE}`) },
  { titulo: bi("Entrega y montaje", "Entrega e montaxe"), texto: bi(`Plazo de entrega y de montaje: ${PENDIENTE}`, `Prazo de entrega e de montaxe: ${PENDIENTE}`) },
];

/** Mini-sitio «Concellos y clubes»: fichas técnicas, presupuesto formal y pasos de compra. */
export default function PaginaConcellos() {
  const apartado = apartadoPorId("concellos");
  return (
    <>
      <PortadaApartado apartado={apartado}>
        <BotonWA mensaje={apartado.mensaje} variant="claro">
          <T t={TXT.cta} />
        </BotonWA>
      </PortadaApartado>

      <Seccion id="para-quien" titulo={TXT.para} texto={TXT.paraTexto}>
        <RejillaNecesidades necesidades={apartado.necesidades} />
      </Seccion>

      <Seccion id="documentacion" titulo={TXT.doc} etiqueta={TXT.docEtiqueta} texto={TXT.docTexto} fondo>
        <ul className="grid gap-3 lg:grid-cols-2">
          {DOCUMENTOS.map((d) => (
            <li key={d.titulo.es} className="flex items-start gap-4 border border-linea bg-white p-5">
              <d.icono aria-hidden className="mt-0.5 size-8 shrink-0 text-marca" strokeWidth={1.5} />
              <div className="min-w-0">
                <h3 className="subtitular text-[20px]">
                  <T t={d.titulo} />
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-gris">
                  <T t={d.texto} />
                </p>
                <p className="mt-3 border-l-[3px] border-marca pl-3 text-[14px] leading-snug text-marino">
                  <strong className="font-extrabold">
                    <T t={TXT.falta} />.
                  </strong>{" "}
                  <T t={d.pendiente} />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion id="pasos" titulo={TXT.pasos} texto={TXT.pasosTexto}>
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {PASOS.map((p, i) => (
            <li key={p.titulo.es} className="border border-linea bg-white p-4">
              <span aria-hidden className="cifras text-[13px] font-extrabold text-marca-oscuro">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="subtitular mt-1.5 text-[18px]">
                <T t={p.titulo} />
              </h3>
              <p className="mt-1.5 text-[15px] leading-snug text-gris">
                <T t={p.texto} />
              </p>
            </li>
          ))}
        </ol>
      </Seccion>

      <Seccion id="presupuesto" titulo={TXT.form} texto={TXT.formTexto} fondo>
        <div className="max-w-3xl border border-linea bg-white p-4 sm:p-6">
          <FormularioWA formulario="concellos" />
        </div>
      </Seccion>
    </>
  );
}
