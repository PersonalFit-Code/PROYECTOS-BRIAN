/**
 * IDIOMAS · castellano y gallego sin duplicar rutas.
 * ───────────────────────────────────────────────────
 * Cada texto fijo se escribe en los dos idiomas (`Bi`) y `<T>` pinta los dos en el HTML. El CSS
 * (globals.css) esconde el que no toca según el `lang` de <html>, que pone un script en la cabecera
 * antes del primer pintado. Así no hay parpadeo al cargar, funciona en componentes de servidor y
 * no hace falta una ruta `/gl/...` por cada página.
 *
 * Los atributos (aria-label, placeholder) y los mensajes de WhatsApp no se pueden esconder con CSS:
 * esos se eligen con `useIdioma()` en componentes de cliente.
 *
 * Los nombres y las descripciones de producto NO se traducen: salen del catálogo tal cual.
 */
export interface Bi {
  es: string;
  gl: string;
}

export type Idioma = keyof Bi;

/** Atajo para escribir un texto en los dos idiomas. */
export const bi = (es: string, gl: string): Bi => ({ es, gl });

export default function T({ t }: { t: Bi }) {
  return (
    <>
      <span data-i="es" lang="es">
        {t.es}
      </span>
      <span data-i="gl" lang="gl">
        {t.gl}
      </span>
    </>
  );
}
