import T, { bi } from "@/i18n/T";

/**
 * Cinta fija y discreta que avisa de que esto es una demo. Va abajo del todo, por encima del
 * contenido, y el `body` deja un hueco de su misma altura para que no tape el pie.
 */
export default function CintaDemo() {
  return (
    <p role="note" className="fixed inset-x-0 bottom-0 z-50 flex min-h-[var(--cinta-h)] items-center justify-center bg-marino-hondo px-3 text-center text-[11px] leading-tight font-semibold text-white">
      <T t={bi("Demo de neuro·node para Grada Sports · contenido de muestra", "Demo de neuro·node para Grada Sports · contido de mostra")} />
    </p>
  );
}
