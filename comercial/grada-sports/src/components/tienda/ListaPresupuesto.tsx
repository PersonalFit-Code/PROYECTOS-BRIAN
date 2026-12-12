"use client";

import Link from "next/link";
import { useRef } from "react";
import { ClipboardList, MessageCircle, Trash2, X } from "lucide-react";
import T, { bi } from "@/i18n/T";
import { useIdioma } from "@/i18n/useIdioma";
import { enlaceLista, quitarDeLista, useLista, vaciarLista } from "@/lib/lista";
import { cn } from "@/lib/utils";

const TXT = {
  titulo: bi("Mi lista de presupuesto", "A miña lista de orzamento"),
  corto: bi("Lista", "Lista"),
  vacia: bi(
    "Tu lista está vacía. En cada producto hay un botón «Añadir a mi lista». Luego los envías todos en un solo WhatsApp.",
    "A túa lista está baleira. En cada produto hai un botón «Engadir á miña lista». Despois envíalos todos nun só WhatsApp.",
  ),
  enviar: bi("Enviar la lista por WhatsApp", "Enviar a lista por WhatsApp"),
  vaciar: bi("Vaciar la lista", "Baleirar a lista"),
  cerrar: bi("Cerrar", "Pechar"),
  nota: bi(
    "La lista se guarda solo en este navegador. No hay precios: te los pasamos al contestar.",
    "A lista gárdase só neste navegador. Non hai prezos: pasámoschos ao contestar.",
  ),
  verCatalogo: bi("Ver el catálogo", "Ver o catálogo"),
};

/**
 * Botón de la lista de presupuesto (con el número de productos) y su ventana. Es un `<dialog>`
 * nativo abierto como modal: el navegador atrapa el foco, cierra con Escape y devuelve el foco al
 * botón. `closedby="any"` añade el cierre al pulsar fuera donde el navegador lo entiende.
 */
export default function ListaPresupuesto({ sobreFoto = false }: { sobreFoto?: boolean }) {
  const lista = useLista();
  const idioma = useIdioma();
  const ventana = useRef<HTMLDialogElement>(null);
  const n = lista.length;
  const cuenta = idioma === "gl" ? `${n} ${n === 1 ? "produto" : "produtos"}` : `${n} ${n === 1 ? "producto" : "productos"}`;

  return (
    <>
      <button
        type="button"
        data-lista-abrir
        aria-haspopup="dialog"
        aria-label={`${TXT.titulo[idioma]}: ${cuenta}`}
        onClick={() => ventana.current?.showModal()}
        className={cn(
          "relative inline-flex h-9 min-w-9 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors",
          sobreFoto ? "cristal-fino" : "border border-marino/25 bg-white/60 text-marino hover:border-marino",
        )}
      >
        <ClipboardList aria-hidden className="size-4 shrink-0" strokeWidth={1.5} />
        <span className="hidden md:inline">
          <T t={TXT.corto} />
        </span>
        <span data-lista-cuenta aria-hidden className={cn("cifras inline-flex min-w-5 items-center justify-center rounded-full px-1 text-[10px] leading-5 font-bold", n > 0 ? "bg-marca-oscuro text-white" : sobreFoto ? "bg-white/25 text-white" : "bg-niebla text-marino")}>
          {n}
        </span>
      </button>

      <dialog ref={ventana} aria-labelledby="lista-titulo" className="ventana" {...{ closedby: "any" }}>
        <div className="flex max-h-[inherit] flex-col">
          <header className="flex items-start justify-between gap-4 border-b border-linea p-4 sm:p-5">
            <div>
              <h2 id="lista-titulo" className="subtitular text-[22px]">
                <T t={TXT.titulo} />
              </h2>
              <p className="cifras mt-0.5 text-[14px] text-gris" aria-live="polite">
                {cuenta}
              </p>
            </div>
            <form method="dialog">
              <button className="inline-flex min-h-11 items-center gap-1.5 border border-linea px-3 text-[13px] font-medium tracking-[0.06em] text-marino uppercase hover:border-marino">
                <X aria-hidden className="size-4" /> <T t={TXT.cerrar} />
              </button>
            </form>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
            {n === 0 ? (
              <div>
                <p className="text-[16px] leading-relaxed text-gris">
                  <T t={TXT.vacia} />
                </p>
                <Link href="/catalogo" onClick={() => ventana.current?.close()} className="mt-4 inline-flex min-h-11 items-center font-bold text-marca-oscuro underline underline-offset-4">
                  <T t={TXT.verCatalogo} />
                </Link>
              </div>
            ) : (
              <ol className="divide-y divide-linea border-y border-linea">
                {lista.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 py-2">
                    <div className="min-w-0 flex-1">
                      <Link href={`/producto/${p.slug}`} onClick={() => ventana.current?.close()} className="block text-[15px] leading-snug font-bold text-marino underline-offset-2 hover:underline">
                        {p.nombre}
                      </Link>
                      <span className="text-[13px] text-gris">Ref. {p.id}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => quitarDeLista(p.id)}
                      aria-label={`${idioma === "gl" ? "Quitar da lista" : "Quitar de la lista"}: ${p.nombre}`}
                      className="inline-flex size-11 shrink-0 items-center justify-center text-gris hover:bg-niebla hover:text-error"
                    >
                      <Trash2 aria-hidden className="size-5" strokeWidth={1.75} />
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <footer className="border-t border-linea p-4 sm:p-5">
            {n > 0 ? (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <a
                  href={enlaceLista(lista, idioma)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-lista-enviar
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-marca-oscuro px-5 py-2 text-center text-[14px] font-medium tracking-[0.06em] text-white uppercase transition-colors hover:bg-marino"
                >
                  <MessageCircle aria-hidden className="size-4 shrink-0" /> <T t={TXT.enviar} />
                </a>
                <button type="button" onClick={vaciarLista} className="inline-flex min-h-12 items-center justify-center px-3 text-[13px] font-medium tracking-[0.06em] text-marino uppercase underline decoration-gris-claro underline-offset-[6px] hover:decoration-marino">
                  <T t={TXT.vaciar} />
                </button>
              </div>
            ) : null}
            <p className="mt-3 text-[13px] leading-relaxed text-gris">
              <T t={TXT.nota} />
            </p>
          </footer>
        </div>
      </dialog>
    </>
  );
}
