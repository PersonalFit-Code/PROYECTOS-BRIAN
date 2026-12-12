import Link from "next/link";
import { EnlaceWA } from "@/components/ui/EnlaceWA";
import Logotipo from "@/components/ui/Logotipo";
import { APARTADOS } from "@/data/apartados";
import { SECCIONES } from "@/data/catalogo";
import { NEGOCIO, PENDIENTE } from "@/data/negocio";
import T, { bi } from "@/i18n/T";

const TXT = {
  catalogo: bi("Catálogo", "Catálogo"),
  apartados: bi("Apartados", "Apartados"),
  legal: bi("Legal", "Legal"),
  contacto: bi("Contacto", "Contacto"),
  wa: bi("WhatsApp y teléfono", "WhatsApp e teléfono"),
  pie: bi(
    "© 2026 Grada Sports · Demo de diseño preparada por neuro·node. Fotos y textos de producto del catálogo de Grada Sports.",
    "© 2026 Grada Sports · Demo de deseño preparada por neuro·node. Fotos e textos de produto do catálogo de Grada Sports.",
  ),
};
const LEGAL = [bi("Aviso legal", "Aviso legal"), bi("Privacidad", "Privacidade"), bi("Cookies", "Cookies")];

/** Pie marino con el logotipo en blanco, el catálogo, los cuatro apartados y el contacto real. */
export default function Footer() {
  const enlace = "inline-flex min-h-11 items-center text-gris-claro underline-offset-4 hover:text-white hover:underline focus-visible:outline-white";
  return (
    <footer className="bg-marino text-white">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-block focus-visible:outline-white" aria-label="Grada Sports, inicio">
            <Logotipo compacto className="text-[44px] text-white" />
          </Link>
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-gris-claro">
            <T t={NEGOCIO.presentacion} />
          </p>
        </div>

        <div>
          <h2 className="etiqueta text-white">
            <T t={TXT.catalogo} />
          </h2>
          <ul className="mt-3 text-[15px]">
            {SECCIONES.map((s) => (
              <li key={s.slug}>
                <Link href={`/categoria/${s.slug}`} className={enlace}>
                  {s.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="etiqueta text-white">
            <T t={TXT.apartados} />
          </h2>
          <ul className="mt-3 text-[15px]">
            {APARTADOS.map((a) => (
              <li key={a.id}>
                <Link href={a.ruta} className={enlace}>
                  <T t={a.nombre} />
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="etiqueta mt-6 text-white">
            <T t={TXT.legal} />
          </h2>
          <ul className="mt-3 space-y-2 text-[15px] text-gris-claro">
            {LEGAL.map((l) => (
              <li key={l.es}>
                <T t={l} /> <span className="text-[13px]">{PENDIENTE}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="etiqueta text-white">
            <T t={TXT.contacto} />
          </h2>
          <ul className="mt-3 text-[15px]">
            <li>
              <EnlaceWA mensaje={NEGOCIO.mensajeGeneral} className={enlace}>
                <T t={TXT.wa} />: {NEGOCIO.telefono.display}
              </EnlaceWA>
            </li>
            <li>
              <a href={`mailto:${NEGOCIO.email}`} className={enlace}>
                {NEGOCIO.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-[14px] leading-relaxed text-gris-claro">
            <T t={NEGOCIO.condiciones} />.
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="container-page py-5 text-[13px] text-gris-claro">
          <T t={TXT.pie} />
        </p>
      </div>
    </footer>
  );
}
