import { createElement } from "react";
import CasoCarballino from "@/components/bloques/CasoCarballino";
import { CuerpoCatalogo, CuerpoNecesidades } from "@/components/portada/ContenidoPanel";
import { ICONO_PANEL } from "@/components/portada/iconos";
import PortadaInteractiva, { type PanelPortada } from "@/components/portada/PortadaInteractiva";
import Logotipo from "@/components/ui/Logotipo";
import { PRODUCTOS, productosDe, type Producto } from "@/data/catalogo";
import { enlaceWhatsApp } from "@/data/negocio";
import { PANELES, type PanelId } from "@/data/paneles";

/** Productos de muestra de cada panel. Salen del catálogo real: aquí solo se elige cuáles. */
const MUESTRA: Record<PanelId, Producto[]> = {
  box: PRODUCTOS.filter((p) => p.box).slice(0, 4),
  instalaciones: productosDe("instalaciones").slice(0, 4),
  concellos: [productosDe("instalaciones")[8], productosDe("entrenamiento")[0], productosDe("gimnasia")[2], productosDe("psicomotricidad")[2]].filter((p): p is Producto => Boolean(p)),
  catalogo: [],
};

/**
 * Portada: UNA pantalla. Arriba, cuatro botones; en el centro, el logotipo en grande. Cada botón
 * abre su panel ahí mismo (qué necesita un box, una instalación, un concello… y cómo consultarlo).
 * Debajo solo quedan el caso de O Carballiño y el pie.
 *
 * Los textos de los botones y de los paneles están en `src/data/paneles.ts`.
 */
export default function Portada() {
  const paneles: PanelPortada[] = PANELES.map((panel) => ({
    id: panel.id,
    boton: panel.boton,
    icono: createElement(ICONO_PANEL[panel.id], { "aria-hidden": true, strokeWidth: 1.75 }),
    etiqueta: panel.etiqueta,
    titulo: panel.titulo,
    cuerpo: panel.id === "catalogo" ? <CuerpoCatalogo /> : <CuerpoNecesidades panel={panel} productos={MUESTRA[panel.id]} />,
    cta: { texto: panel.cta.texto, href: enlaceWhatsApp(panel.cta.mensaje) },
    secundario: panel.secundario,
  }));

  return (
    <>
      <PortadaInteractiva paneles={paneles} logotipo={<Logotipo className="portada-logotipo" />} lema="Material e instalaciones deportivas en Galicia" />
      <div className="border-t border-linea bg-niebla">
        <CasoCarballino compacto />
      </div>
    </>
  );
}
