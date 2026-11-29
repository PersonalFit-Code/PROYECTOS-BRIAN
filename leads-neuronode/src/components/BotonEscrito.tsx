"use client";

import { Check, Undo2, X } from "lucide-react";
import { useState, useTransition } from "react";
import { deshacerEscrito, yaEscrito } from "@/app/(app)/negocios/[id]/acciones";

export type CanalContacto = "instagram" | "llamada" | "whatsapp" | "correo";

const TXT: Record<CanalContacto, string> = { instagram: "Instagram", llamada: "Llamada", whatsapp: "WhatsApp", correo: "Correo" };

/**
 * El ✓ de la lista: «ya le he contactado» sin entrar en la ficha. Si hay varios canales posibles,
 * pregunta por cuál. Queda apuntado y el negocio pasa a «Esperando respuesta». «Deshacer» lo deja como estaba.
 */
export function BotonEscrito({ negocioId, canales, estado }: { negocioId: string; canales: CanalContacto[]; estado: string }) {
  const [contactoId, setContactoId] = useState<string | null>(null);
  const [hechoPor, setHechoPor] = useState<CanalContacto | null>(null);
  const [eligiendo, setEligiendo] = useState(false);
  const [error, setError] = useState(false);
  const [cargando, empezar] = useTransition();
  const opciones: CanalContacto[] = canales.length ? canales : ["instagram"];

  function marcar(canal: CanalContacto) {
    setError(false);
    empezar(async () => {
      try {
        setContactoId(await yaEscrito(negocioId, canal));
        setHechoPor(canal);
        setEligiendo(false);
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
        setHechoPor(null);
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
          Contactado{hechoPor ? ` por ${TXT[hechoPor]}` : ""}
        </span>
        <button type="button" onClick={deshacer} disabled={cargando} className="inline-flex min-h-11 items-center gap-1 rounded-xl px-2 text-sm font-bold text-muted hover:text-brand">
          <Undo2 className="size-4" aria-hidden />
          Deshacer
        </button>
      </span>
    );
  }

  const textoBoton = estado === "esperando" ? "Le he vuelto a contactar" : "Ya le he contactado";

  if (eligiendo) {
    return (
      <span role="group" aria-label="¿Por dónde le has contactado?" className="inline-flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-muted">¿Por dónde?</span>
        {opciones.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => marcar(c)}
            disabled={cargando}
            className="inline-flex min-h-11 items-center rounded-xl bg-brand px-3 text-sm font-bold text-white hover:brightness-110 disabled:opacity-60"
          >
            {TXT[c]}
          </button>
        ))}
        <button type="button" onClick={() => setEligiendo(false)} aria-label="Cancelar" className="inline-flex size-11 items-center justify-center rounded-xl text-muted hover:text-brand">
          <X className="size-4" aria-hidden />
        </button>
        {error && (
          <span role="status" className="text-sm font-bold text-bad">
            No se guardó. Prueba otra vez.
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={() => (opciones.length === 1 ? marcar(opciones[0]) : setEligiendo(true))}
        disabled={cargando}
        title="Apúntalo cuando ya le hayas contactado: pasa a «Esperando respuesta»"
        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-3 text-sm font-bold text-white hover:brightness-110 disabled:opacity-60"
      >
        <Check className="size-4" aria-hidden />
        {cargando ? "Guardando…" : textoBoton}
      </button>
      {error && (
        <span role="status" className="text-sm font-bold text-bad">
          No se guardó. Prueba otra vez.
        </span>
      )}
    </span>
  );
}
