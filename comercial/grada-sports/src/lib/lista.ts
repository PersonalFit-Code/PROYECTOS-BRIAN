"use client";

import { useSyncExternalStore } from "react";
import { enlaceWhatsApp } from "@/data/negocio";
import type { Idioma } from "@/i18n/T";

/**
 * LISTA DE PRESUPUESTO · un carrito sin pago.
 * La persona marca productos, se guardan en SU navegador (`localStorage`) y se envían todos en un
 * solo mensaje de WhatsApp. No hay servidor ni datos personales: solo referencia y nombre de producto.
 */
export interface ProductoLista {
  id: string;
  nombre: string;
  slug: string;
}

const CLAVE = "grada:lista";
const AVISO = "grada:lista";
const VACIA: ProductoLista[] = [];

/* `useSyncExternalStore` necesita que la lectura devuelva el MISMO array mientras no cambie nada. */
let textoLeido: string | null = null;
let listaLeida: ProductoLista[] = VACIA;

function leer(): ProductoLista[] {
  let texto: string | null = null;
  try {
    texto = window.localStorage.getItem(CLAVE);
  } catch {
    return listaLeida;
  }
  if (texto === textoLeido) return listaLeida;
  textoLeido = texto;
  try {
    const datos: unknown = texto ? JSON.parse(texto) : [];
    listaLeida = Array.isArray(datos)
      ? datos.filter((d): d is ProductoLista => Boolean(d) && typeof d.id === "string" && typeof d.nombre === "string" && typeof d.slug === "string").slice(0, 60)
      : VACIA;
  } catch {
    listaLeida = VACIA;
  }
  return listaLeida;
}

function guardar(lista: ProductoLista[]) {
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(lista));
  } catch {
    /* Sin almacenamiento (modo privado): la lista vale hasta recargar. */
    textoLeido = null;
    listaLeida = lista;
  }
  window.dispatchEvent(new Event(AVISO));
}

function suscribir(avisar: () => void) {
  window.addEventListener(AVISO, avisar);
  /* `storage` avisa de los cambios hechos en otra pestaña. */
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(AVISO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

/** La lista guardada. En el servidor y al hidratar, vacía. */
export function useLista(): ProductoLista[] {
  return useSyncExternalStore(suscribir, leer, () => VACIA);
}

/** Añade el producto si no está; lo quita si ya estaba. */
export function alternarEnLista(producto: ProductoLista) {
  const lista = leer();
  guardar(lista.some((p) => p.id === producto.id) ? lista.filter((p) => p.id !== producto.id) : [...lista, { id: producto.id, nombre: producto.nombre, slug: producto.slug }]);
}

export const quitarDeLista = (id: string) => guardar(leer().filter((p) => p.id !== id));
export const vaciarLista = () => guardar([]);

/** Un solo WhatsApp con todos los productos de la lista, uno por línea. */
export function enlaceLista(lista: ProductoLista[], idioma: Idioma) {
  const saludo =
    idioma === "gl" ? "Ola, quero consultar prezo e dispoñibilidade destes produtos:" : "Hola, quiero consultar precio y disponibilidad de estos productos:";
  return enlaceWhatsApp([saludo, ...lista.map((p, i) => `${i + 1}. ${p.nombre} (ref. ${p.id})`)].join("\n"));
}
