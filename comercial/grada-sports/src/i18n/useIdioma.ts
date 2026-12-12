"use client";

import { useSyncExternalStore } from "react";
import type { Idioma } from "./T";

const AVISO = "grada:idioma";
/** Clave de `localStorage` con el idioma elegido. No es un dato personal: solo «es» o «gl». */
export const CLAVE_IDIOMA = "grada:idioma";

function suscribir(avisar: () => void) {
  window.addEventListener(AVISO, avisar);
  return () => window.removeEventListener(AVISO, avisar);
}

/** Idioma en uso. Manda el `lang` de <html>. En el servidor y al hidratar, castellano. */
export function useIdioma(): Idioma {
  return useSyncExternalStore(
    suscribir,
    () => (document.documentElement.lang === "gl" ? "gl" : "es"),
    () => "es",
  );
}

/** Cambia el idioma de toda la web: `lang` del documento, elección guardada y aviso a React. */
export function ponerIdioma(idioma: Idioma) {
  document.documentElement.lang = idioma;
  try {
    window.localStorage.setItem(CLAVE_IDIOMA, idioma);
  } catch {
    /* Sin almacenamiento (modo privado): el idioma vale hasta recargar. */
  }
  window.dispatchEvent(new Event(AVISO));
}
