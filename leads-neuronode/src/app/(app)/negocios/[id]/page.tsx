import { AtSign, ArrowLeft, Globe, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuionLlamada } from "@/components/GuionLlamada";
import { AreaTexto, Boton, Card, EtiquetaEstado } from "@/components/ui";
import { enlaceCorreo, enlaceLlamar, enlaceSeguro, enlaceWhatsapp, fechaHora, telefonoBonito, webCorta } from "@/lib/formato";
import { montarGuion, type Guion } from "@/lib/guion";
import { leerPerfil } from "@/lib/perfil";
import { getSesion } from "@/lib/sesion";
import { CANAL_HISTORIAL_TXT, ESTADO_TXT, SECTOR_TXT, type Contacto, type Diagnostico, type Negocio, type Propuesta } from "@/lib/tipos";
import { FormContacto } from "./FormContacto";
import { YaEscrito } from "./YaEscrito";
import { guardarNotas } from "./acciones";

export const metadata: Metadata = { title: "Ficha" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function Bloque({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <Card className="p-5">
      <h2 className="mb-3 text-lg font-bold">{titulo}</h2>
      {children}
    </Card>
  );
}

export default async function Ficha({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const { db } = await getSesion();

  const [{ data: negocio }, { data: dolores }, { data: propuesta }, { data: contactos }, { count: permisos }] = await Promise.all([
    db.from("negocios").select("*").eq("id", id).maybeSingle(),
    db.from("diagnosticos").select("*").eq("negocio_id", id).order("creado"),
    db.from("propuestas").select("*").eq("negocio_id", id).maybeSingle(),
    db.from("contactos").select("*").eq("negocio_id", id).order("creado", { ascending: false }),
    db.from("consentimientos").select("id", { count: "exact", head: true }).eq("negocio_id", id),
  ]);
  if (!negocio) notFound();
  const n = negocio as Negocio;
  const p = propuesta as Propuesta | null;
  const guion = montarGuion(n, ((dolores ?? []) as Diagnostico[]).map((d) => d.dolor), p?.guion as Partial<Guion> | null);
  const web = enlaceSeguro(n.web);
  const ig = enlaceSeguro(n.instagram);
  const fuente = enlaceSeguro(n.fuente_url);
  // A infoproductores y coaches les escribe Brian con sus palabras: no se enseñan textos hechos.
  const escribeBrian = n.sector === "infoproducto";
  const perfil = leerPerfil(n.notas);

  return (
    <>
      <Link href="/despacho/guion#escribir" className="mb-4 inline-flex min-h-11 items-center gap-2 font-bold text-muted hover:text-brand">
        <ArrowLeft className="size-4" aria-hidden />
        Mensajes de Gus
      </Link>

      <header className="mb-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight break-words sm:text-3xl">{n.nombre}</h1>
          <EtiquetaEstado estado={n.estado} />
        </div>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-muted">
          <span>{n.subsector ?? SECTOR_TXT[n.sector]}</span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-4" aria-hidden />
            {[n.direccion, n.localidad, n.provincia, n.comunidad].filter(Boolean).join(", ")}
          </span>
        </p>
        <div className="mt-4 flex flex-wrap gap-2 font-bold">
          {enlaceLlamar(n.telefono) && (
            <a href={enlaceLlamar(n.telefono)!} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 text-white hover:brightness-110">
              <Phone className="size-4" aria-hidden />
              Llamar al {telefonoBonito(n.telefono)}
            </a>
          )}
          {enlaceWhatsapp(n.telefono) && (
            <a href={enlaceWhatsapp(n.telefono)!} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 hover:bg-soft">
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp
            </a>
          )}
          {web && (
            <a href={web} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 hover:bg-soft">
              <Globe className="size-4" aria-hidden />
              {webCorta(web)}
            </a>
          )}
          {ig && (
            <a href={ig} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 hover:bg-soft">
              <AtSign className="size-4" aria-hidden />
              Instagram
            </a>
          )}
        </div>
        {n.email_generico && (
          <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <Mail className="size-4 text-muted" aria-hidden />
            {enlaceCorreo(n.email_generico) ? (
              <a href={enlaceCorreo(n.email_generico)!} className="font-bold text-brand underline-offset-2 hover:underline">
                {n.email_generico}
              </a>
            ) : (
              <span>{n.email_generico}</span>
            )}
            {permisos ? (
              <span className="tono-verde inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold">
                <ShieldCheck className="size-3.5" aria-hidden />
                Ha pedido el correo
              </span>
            ) : (
              <span className="tono-gris rounded-full px-2.5 py-0.5 text-xs font-bold">Correo: solo después de hablar con él</span>
            )}
          </p>
        )}
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <Bloque titulo="Lo que hemos visto">
          {(dolores ?? []).length === 0 ? (
            <p className="text-muted">Todavía no hay diagnóstico de este negocio.</p>
          ) : (
            <ul className="space-y-3">
              {(dolores as Diagnostico[]).map((d) => {
                const prueba = enlaceSeguro(d.prueba_url);
                return (
                  <li key={d.id} className="border-l-4 border-brand pl-3">
                    <p className="font-bold">{d.dolor}</p>
                    <p className="text-sm text-muted">{d.prueba}</p>
                    {prueba && (
                      <a href={prueba} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-brand underline">
                        Ver la prueba
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          {fuente && (
            <p className="mt-4 text-sm text-muted">
              Fuente de los datos:{" "}
              <a href={fuente} target="_blank" rel="noopener noreferrer" className="font-bold text-brand underline">
                {webCorta(fuente).slice(0, 50)}
              </a>
            </p>
          )}
        </Bloque>

        <Bloque titulo="Apuntar un contacto">
          <YaEscrito negocioId={n.id} porDefecto={n.instagram || n.sector === "infoproducto" ? "instagram" : "whatsapp"} esperando={n.estado === "esperando"} />
          <FormContacto negocioId={n.id} />
        </Bloque>

        {escribeBrian && (
          <div className="order-first lg:col-span-2">
            <Bloque titulo="Para escribirle tú">
              <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-soft p-3"><dt className="text-xs font-bold text-muted">Seguidores</dt><dd className="text-lg font-bold">{perfil.seguidores ?? "Por confirmar"}</dd></div>
                <div className="rounded-xl bg-soft p-3"><dt className="text-xs font-bold text-muted">Palabra que usa</dt><dd className="text-lg font-bold text-brand">{perfil.palabra ?? "Por confirmar"}</dd></div>
                <div className="rounded-xl bg-soft p-3"><dt className="text-xs font-bold text-muted">Qué vende</dt><dd className="font-bold">{perfil.vende ?? "Por confirmar"}</dd></div>
                <div className="rounded-xl bg-soft p-3"><dt className="text-xs font-bold text-muted">Ciudad</dt><dd className="font-bold">{perfil.ciudad ?? "Por confirmar"}</dd></div>
              </dl>
              <p className="mt-3 text-sm text-muted">El detalle para empezar la conversación y el enlace a su publicación están en «Lo que hemos visto».</p>
            </Bloque>
          </div>
        )}

        {/* A quien se le escribe por Instagram, el mensaje listo para copiar va lo primero. */}
        {!escribeBrian && <div className={guion.secuenciaDM.length > 0 ? "order-first lg:col-span-2" : "lg:col-span-2"}>
          <Bloque titulo={guion.secuenciaDM.length > 0 ? "Cómo contactarle" : "Guion de la llamada"}>
            <GuionLlamada guion={guion} />
            {p?.mensaje_corto && (
              <div className="mt-5 border-t border-line pt-4">
                <h3 className="text-sm font-bold text-muted">Mensaje corto</h3>
                <p className="whitespace-pre-line">{p.mensaje_corto}</p>
              </div>
            )}
          </Bloque>
        </div>}

        <Bloque titulo="Historial">
          {(contactos ?? []).length === 0 ? (
            <p className="text-muted">Aún no se le ha contactado.</p>
          ) : (
            <ol className="space-y-3">
              {(contactos as Contacto[]).map((c) => (
                <li key={c.id} className="border-b border-line pb-3 last:border-0 last:pb-0">
                  <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="font-bold">
                      {CANAL_HISTORIAL_TXT[c.canal]} · {ESTADO_TXT[c.resultado]}
                    </span>
                    <time dateTime={c.creado} className="text-sm text-muted">
                      {fechaHora(c.creado)}
                    </time>
                  </p>
                  {c.nota && <p className="text-sm">{c.nota}</p>}
                  {c.proxima_fecha && <p className="text-sm text-warn">Volver a llamar el {c.proxima_fecha.split("-").reverse().join("/")}</p>}
                </li>
              ))}
            </ol>
          )}
        </Bloque>

        <div className="lg:col-span-2">
          <Bloque titulo="Notas">
            <form action={guardarNotas} className="space-y-3">
              <input type="hidden" name="negocio_id" value={n.id} />
              <AreaTexto etiqueta="Notas del negocio" name="notas" defaultValue={n.notas ?? ""} maxLength={600} />
              <Boton>Guardar notas</Boton>
            </form>
          </Bloque>
        </div>
      </div>
    </>
  );
}
