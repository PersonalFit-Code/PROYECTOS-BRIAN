import Boton from "@/components/ui/Boton";
import T, { bi } from "@/i18n/T";

export default function NoEncontrado() {
  return (
    <section className="border-b border-linea bg-white pt-[var(--header-h)] text-marino">
      <div className="container-page py-24">
        <p className="etiqueta text-gris">Error 404</p>
        <h1 className="titular mt-4 text-4xl sm:text-6xl">
          <T t={bi("Esta página no existe", "Esta páxina non existe")} />
        </h1>
        <div className="mt-10">
          <Boton href="/">
            <T t={bi("Volver al inicio", "Volver ao inicio")} />
          </Boton>
        </div>
      </div>
    </section>
  );
}
