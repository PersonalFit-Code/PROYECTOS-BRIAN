"use client";

import { Check, Undo2 } from "lucide-react";
import { useState, useTransition } from "react";
import { deshacerEscrito, yaEscrito } from "@/app/(app)/negocios/[id]/acciones";

/**
 * El ✓ de la lista: «ya le he escrito» sin entrar en la ficha. Queda apuntado y el negocio pasa a
 * «Esperando respuesta». Si te equivocas, «Deshacer» lo deja como estaba.
 */
export function BotonEscrito({ negocioId, canal, estado }: { negocioId: string; canal: string; estado: string }) {
  const [contactoId, setContactoId] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [cargando, empezar] = useTransition();

  function marcar() {
    setError(false);
    empezar(async () => {
      try {
        setContactoId(await yaEscrito(negocioId, canal));
      } catch {
        setError(true);
      }
    });
  }

  function deshacer() {
    if (!contactoId) return;
    setError(false);
    empezar(async () => {
      try {
        await deshacerEscrito(negocioId, contactoId, estado);
        setContactoId(null);
      } catch {
        setError(true);
      }
    });
  }

  if (contactoId) {
    return (
      <span className="inline-flex flex-wrap items-center gap-2">
        <span className="tono-verde inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold">
          <Check className="size-4" aria-hidden />
          Escrito
        </span>
        <button type="button" onClick={deshacer} disabled={cargando} className="inline-flex min-h-11 items-center gap-1 rounded-xl px-2 text-sm font-bold text-muted hover:text-brand">
          <Undo2 className="size-4" aria-hidden />
          Deshacer
        </button>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={marcar}
        disabled={cargando}
        aria-label="Ya le he escrito"
        title="Ya le he escrito: pasa a «Esperando respuesta»"
        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-3 text-sm font-bold text-white hover:brightness-110 disabled:opacity-60"
      >
        <Check className="size-4" aria-hidden />
        {cargando ? "Guardando…" : estado === "esperando" ? "Le he vuelto a escribir" : "Ya le he escrito"}
      </button>
      {error && (
        <span role="status" className="text-sm font-bold text-bad">
          No se guardó. Prueba otra vez.
        </span>
      )}
    </span>
  );
}
