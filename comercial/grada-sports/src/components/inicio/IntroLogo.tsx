"use client";

import { useEffect } from "react";

/** Lo que dura la animación de entrada, en milisegundos. Coincide con los tiempos de globals.css. */
const DURACION = 2200;
/** Marca de sesión: la animación solo sale la primera vez que se abre la web en esa pestaña. */
const CLAVE = "grada:intro";

/**
 * Controla la animación de entrada del logotipo de la portada.
 *  · La ENCIENDE un script de la cabecera (layout.tsx) poniendo `data-intro` en <html> antes del
 *    primer pintado: solo en la primera visita de la sesión y nunca con «reducir movimiento».
 *  · La animación es CSS. Aquí solo se apaga: a los 2,2 s, o antes si la persona
 *    toca una tecla, hace clic o mueve la rueda.
 */
export default function IntroLogo() {
  useEffect(() => {
    const raiz = document.documentElement;
    if (!raiz.hasAttribute("data-intro")) return;
    try {
      window.sessionStorage.setItem(CLAVE, "1");
    } catch {
      /* Sin almacenamiento: saldrá en cada carga, que no rompe nada. */
    }
    const eventos = ["keydown", "pointerdown", "wheel", "touchmove"] as const;
    const apagar = () => {
      raiz.removeAttribute("data-intro");
      window.clearTimeout(reloj);
      eventos.forEach((e) => window.removeEventListener(e, apagar));
    };
    const reloj = window.setTimeout(apagar, DURACION);
    eventos.forEach((e) => window.addEventListener(e, apagar, { passive: true }));
    return apagar;
  }, []);

  return null;
}
