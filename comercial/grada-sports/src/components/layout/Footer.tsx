import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { NEGOCIO } from "@/data/negocio";
import { MENU_CATALOGO, MENU_SERVICIOS } from "./navegacion";

/** Pie marino con el logo en blanco, el catálogo, las páginas de servicio y el contacto real. */
export default function Footer() {
  const legal = ["Aviso legal", "Privacidad", "Cookies"];
  const enlace = "inline-flex min-h-9 items-center text-gris-claro underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="bg-marino text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-block" aria-label="Grada Sports, inicio">
            <Logo blanco className="h-12" />
          </Link>
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-gris-claro">{NEGOCIO.presentacion}</p>
        </div>

        <div>
          <h2 className="etiqueta text-white">Catálogo</h2>
          <ul className="mt-4 text-[15px]">
            {MENU_CATALOGO.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className={enlace}>
                  {m.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="etiqueta text-white">Proyectos</h2>
          <ul className="mt-4 text-[15px]">
            {MENU_SERVICIOS.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className={enlace}>
                  {m.nombre}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="etiqueta mt-8 text-white">Legal</h2>
          <ul className="mt-4 space-y-2 text-[15px] text-gris-claro">
            {legal.map((l) => (
              <li key={l}>
                {l} <span className="text-[13px]">[PENDIENTE]</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="etiqueta text-white">Contacto</h2>
          <ul className="mt-4 text-[15px]">
            <li>
              <a href={NEGOCIO.whatsapp} target="_blank" rel="noopener noreferrer" className={enlace}>
                WhatsApp {NEGOCIO.telefono.display}
              </a>
            </li>
            <li>
              <a href={NEGOCIO.telefono.tel} className={enlace}>
                Teléfono {NEGOCIO.telefono.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${NEGOCIO.email}`} className={enlace}>
                {NEGOCIO.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-[14px] leading-relaxed text-gris-claro">{NEGOCIO.condiciones}.</p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="container-page py-5 text-[13px] text-gris-claro">© 2026 Grada Sports · Demo de diseño preparada por neuro·node. Fotos y textos de producto del catálogo de Grada Sports.</p>
      </div>
    </footer>
  );
}
