import { AtSign, ChevronRight, Globe, Mail, MapPin, MessageCircle, Phone, RotateCcw } from "lucide-react";
import Link from "next/link";
import { BotonEscrito, type CanalContacto } from "@/components/BotonEscrito";
import { EtiquetaEstado } from "@/components/ui";
import { enlaceCorreo, enlaceLlamar, enlaceSeguro, enlaceWhatsapp, telefonoBonito, webCorta } from "@/lib/formato";
import { leerPerfil, tocaVolver } from "@/lib/perfil";
import { SECTOR_TXT, type Negocio } from "@/lib/tipos";

export type NegocioConDolor = Negocio & { diagnosticos: { dolor: string }[]; contactos?: { creado: string }[] };

/** Estados en los que tiene sentido marcar «ya le he escrito» desde la lista. */
const PARA_ESCRIBIR = ["pendiente", "esperando", "volver", "sin_respuesta"];

/** Fila de un negocio: lo justo para decidir a quién llamar y entrar en su ficha. */
export function TarjetaNegocio({ n }: { n: NegocioConDolor }) {
  const web = enlaceSeguro(n.web);
  const ig = enlaceSeguro(n.instagram);
  const perfil = leerPerfil(n.notas);
  const tienePerfil = Boolean(perfil.seguidores || perfil.palabra);
  const dolor = n.diagnosticos[0]?.dolor ?? (tienePerfil ? null : n.notas);
  const volver = tocaVolver(n.estado, n.contactos);
  const llamar = enlaceLlamar(n.telefono);
  const whatsapp = enlaceWhatsapp(n.telefono);
  const correo = enlaceCorreo(n.email_generico);
  const canales: CanalContacto[] = [
    ...(ig || n.sector === "infoproducto" ? (["instagram"] as const) : []),
    ...(llamar ? (["llamada", "whatsapp"] as const) : []),
    ...(correo ? (["correo"] as const) : []),
  ];
  return (
    <li className="rounded-2xl border border-line bg-bg p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link href={`/negocios/${n.id}`} className="group inline-flex items-center gap-1 font-[family-name:var(--font-titulo)] text-base font-bold hover:text-brand">
            <span className="break-words">{n.nombre}</span>
            <ChevronRight className="size-4 shrink-0 text-muted group-hover:text-brand" aria-hidden />
          </Link>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-muted">
            <span>{n.subsector ?? SECTOR_TXT[n.sector]}</span>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden />
              {[n.localidad, n.provincia].filter(Boolean).join(", ") || n.comunidad}
            </span>
          </p>
        </div>
        <EtiquetaEstado estado={n.estado} />
      </div>
      {volver && (
        <p className="tono-ambar mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold">
          <RotateCcw className="size-3.5" aria-hidden />
          Toca volver a escribir: hace más de 3 días
        </p>
      )}
      {tienePerfil && (
        <p className="mt-2 flex flex-wrap gap-1.5 text-xs font-bold">
          {perfil.seguidores && <span className="rounded-full bg-soft px-2.5 py-1">{perfil.seguidores} seguidores</span>}
          {perfil.palabra && <span className="rounded-full bg-soft px-2.5 py-1 text-brand">{perfil.palabra}</span>}
          {perfil.vende && <span className="rounded-full bg-soft px-2.5 py-1">Vende: {perfil.vende}</span>}
        </p>
      )}
      {dolor && <p className="mt-2 text-sm">{dolor}</p>}
      <div className="mt-3 flex flex-wrap gap-2 text-sm font-bold">
        {PARA_ESCRIBIR.includes(n.estado) && <BotonEscrito negocioId={n.id} canales={canales} estado={n.estado} />}
        {llamar && (
          <a href={llamar} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-soft px-3 text-brand hover:brightness-95">
            <Phone className="size-4" aria-hidden />
            {telefonoBonito(n.telefono)}
          </a>
        )}
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 hover:bg-soft">
            <MessageCircle className="size-4" aria-hidden />
            WhatsApp
          </a>
        )}
        {correo && (
          <a href={correo} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 hover:bg-soft">
            <Mail className="size-4" aria-hidden />
            <span className="max-w-48 truncate">{n.email_generico}</span>
          </a>
        )}
        {web && (
          <a href={web} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 hover:bg-soft">
            <Globe className="size-4" aria-hidden />
            <span className="max-w-40 truncate">{webCorta(web)}</span>
          </a>
        )}
        {ig && (
          <a href={ig} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 hover:bg-soft">
            <AtSign className="size-4" aria-hidden />
            Instagram
          </a>
        )}
      </div>
      {(whatsapp || correo) && <p className="mt-2 text-xs text-muted">WhatsApp y correo: solo después de hablar con él o si te lo ha pedido. Llamar sí puedes.</p>}
    </li>
  );
}
