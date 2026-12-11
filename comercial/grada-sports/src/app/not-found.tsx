import Boton from "@/components/ui/Boton";

export default function NoEncontrado() {
  return (
    <section className="border-b border-linea bg-white pt-[var(--header-h)] text-marino">
      <div className="container-page py-24">
        <p className="etiqueta text-gris">Error 404</p>
        <h1 className="titular mt-4 text-4xl sm:text-6xl">Esta página no existe</h1>
        <div className="mt-10">
          <Boton href="/">Volver al inicio</Boton>
        </div>
      </div>
    </section>
  );
}
