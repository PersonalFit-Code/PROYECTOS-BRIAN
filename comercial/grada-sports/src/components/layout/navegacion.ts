import { SECCIONES } from "@/data/catalogo";

export interface ItemMenu {
  nombre: string;
  href: string;
  descripcion?: string;
}

/** El catálogo: las 7 secciones de Grada, cada una con su página. */
export const MENU_CATALOGO: ItemMenu[] = SECCIONES.map((s) => ({
  nombre: s.nombre,
  href: `/categoria/${s.slug}`,
  descripcion: s.descripcion,
}));

/** Las dos páginas de servicio, que es donde se pide presupuesto. */
export const MENU_SERVICIOS: ItemMenu[] = [
  { nombre: "Equipa tu box", href: "/equipa-tu-box", descripcion: "Boxes y gimnasios que empiezan de cero" },
  { nombre: "Instalaciones", href: "/instalaciones", descripcion: "Pádel, pabellones, suelos, porterías y redes" },
];
