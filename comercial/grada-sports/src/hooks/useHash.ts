"use client";

import { useSyncExternalStore } from "react";

/** Aviso propio: `history.replaceState` no lanza `hashchange`, así que se avisa a mano. */
const AVISO = "grada:hash";

function suscribir(avisar: () => void) {
  window.addEventListener("hashchange", avisar);
  window.addEventListener("popstate", avisar);
  window.addEventListener(AVISO, avisar);
  return () => {
    window.removeEventListener("hashchange", avisar);
    window.removeEventListener("popstate", avisar);
    window.removeEventListener(AVISO, avisar);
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

/** Cambia la `#` de la dirección sin recargar ni mover la página, y avisa a quien use `useHash`. */
export function ponerHash(hash: string) {
  const url = hash ? `#${hash}` : window.location.pathname + window.location.search;
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(AVISO));
}

const sinSuscripcion = () => () => {};

/** `false` en el servidor y en el primer pintado; `true` cuando React ya controla la página. */
export function useHidratado() {
  return useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  );
}
