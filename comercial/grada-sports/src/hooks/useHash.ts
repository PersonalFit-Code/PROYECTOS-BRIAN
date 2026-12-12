"use client";

import { useSyncExternalStore } from "react";

function suscribir(avisar: () => void) {
  window.addEventListener("hashchange", avisar);
  window.addEventListener("popstate", avisar);
  return () => {
    window.removeEventListener("hashchange", avisar);
    window.removeEventListener("popstate", avisar);
  };
}

/**
 * Lo que va detrás de la `#` en la dirección (sin la `#`). En el servidor, cadena vacía.
 * Se lee con `useSyncExternalStore`: no hace falta guardar una copia en el estado.
 */
export function useHash() {
  return useSyncExternalStore(
    suscribir,
    () => decodeURIComponent(window.location.hash.slice(1)),
    () => "",
  );
}
