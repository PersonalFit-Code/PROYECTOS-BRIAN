"use client";

import { useId, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { Paperclip, Send } from "lucide-react";
import Boton from "@/components/ui/Boton";
import { limpiarTelefono } from "@/data/asistente";
import { FORMULARIOS, type CampoFormulario, type DefFormulario, type FormularioId } from "@/data/formularios";
import { enlaceWhatsApp } from "@/data/negocio";
import T, { bi, type Bi } from "@/i18n/T";
import { useIdioma } from "@/i18n/useIdioma";

const TXT = {
  obligatorio: bi("(obligatorio)", "(obrigatorio)"),
  opcional: bi("(opcional)", "(opcional)"),
  elige: bi("Elige una opción", "Escolle unha opción"),
  errLista: bi("Elige una opción de la lista.", "Escolle unha opción da lista."),
  errNumero: bi("Escribe solo el número, sin letras. Por ejemplo: 300.", "Escribe só o número, sen letras. Por exemplo: 300."),
  errArea: bi("Cuéntanoslo, aunque sea en una frase.", "Cóntanolo, aínda que sexa nunha frase."),
  errTexto: bi("Rellena este campo.", "Enche este campo."),
  errTelefono: bi("El teléfono debe tener 9 cifras. Por ejemplo: 600 123 456.", "O teléfono debe ter 9 cifras. Por exemplo: 600 123 456."),
  abierto: bi("Hemos abierto WhatsApp con tu mensaje ya escrito. Solo falta que pulses enviar. ¿No se ha abierto?", "Abrimos WhatsApp coa túa mensaxe xa escrita. Só falta que premas enviar. Non se abriu?"),
  abrir: bi("Abrir WhatsApp", "Abrir WhatsApp"),
  noGuarda: bi(
    "Este formulario no guarda ni envía tus datos: abre WhatsApp con el mensaje ya escrito y tú decides si lo envías.",
    "Este formulario non garda nin envía os teus datos: abre WhatsApp coa mensaxe xa escrita e ti decides se a envías.",
  ),
};

/** Devuelve el error de un campo, o `null` si está bien. */
function validar(campo: CampoFormulario, valor: string): Bi | null {
  const v = valor.trim();
  if (!v) {
    if (!campo.obligatorio) return null;
    return campo.tipo === "lista" ? TXT.errLista : campo.tipo === "area" ? TXT.errArea : campo.tipo === "telefono" ? TXT.errTelefono : TXT.errTexto;
  }
  if (campo.tipo === "numero") return /^\d{1,6}([.,]\d{1,2})?$/.test(v) ? null : TXT.errNumero;
  if (campo.tipo === "area") return v.length >= 5 ? null : TXT.errArea;
  if (campo.tipo === "telefono") return limpiarTelefono(v) ? null : TXT.errTelefono;
  return v.length >= 2 ? null : TXT.errTexto;
}

/**
 * Formulario que acaba en WhatsApp. No envía nada a ningún servidor ni guarda nada: al enviar,
 * monta el mensaje con lo rellenado (en el idioma elegido) y abre WhatsApp.
 *
 * Accesibilidad: cada campo tiene su etiqueta visible encima y dice si es obligatorio; se valida al
 * salir del campo y al enviar (nunca en cada tecla); el error se une al campo con `aria-describedby`
 * y `aria-invalid`, y al enviar con fallos el foco va al primero.
 */
export default function FormularioWA({ formulario }: { formulario: FormularioId }) {
  const def: DefFormulario = FORMULARIOS[formulario];
  const idioma = useIdioma();
  const id = useId();
  const [errores, setErrores] = useState<Record<string, Bi | null>>({});
  const [enlace, setEnlace] = useState<string | null>(null);

  /* Mientras se pulsa el botón no se valida al salir del campo: el error que aparece mueve el botón
     justo debajo del dedo y la pulsación se pierde. Al enviar se valida todo igualmente. */
  const pulsandoBoton = useRef(false);

  const alSalir = (e: FocusEvent<HTMLFormElement>) => {
    if (pulsandoBoton.current) return;
    const control = e.target as unknown as HTMLInputElement;
    const campo = def.campos.find((c) => c.nombre === control.name);
    if (campo) setErrores((prev) => ({ ...prev, [campo.nombre]: validar(campo, control.value) }));
  };

  const alEnviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formularioEl = e.currentTarget;
    const datos = new FormData(formularioEl);
    const valor = (c: CampoFormulario) => String(datos.get(c.nombre) ?? "").trim();
    const nuevos: Record<string, Bi | null> = {};
    for (const c of def.campos) nuevos[c.nombre] = validar(c, valor(c));
    setErrores(nuevos);
    const primero = def.campos.find((c) => nuevos[c.nombre]);
    if (primero) {
      setEnlace(null);
      (formularioEl.elements.namedItem(primero.nombre) as HTMLElement | null)?.focus();
      return;
    }
    const lineas = [def.saludo[idioma], ...def.campos.filter((c) => valor(c)).map((c) => `${c.etiqueta[idioma]}: ${valor(c)}${c.unidad ? ` ${c.unidad}` : ""}`)];
    const url = enlaceWhatsApp(lineas.join("\n"));
    setEnlace(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={alEnviar} onBlur={alSalir} noValidate className="grid gap-5 sm:grid-cols-2">
      {def.campos.map((c) => {
        const error = errores[c.nombre];
        const idCampo = `${id}-${c.nombre}`;
        const descritoPor = [c.ayuda ? `${idCampo}-ayuda` : "", error ? `${idCampo}-error` : ""].filter(Boolean).join(" ") || undefined;
        const comun = { id: idCampo, name: c.nombre, className: "campo mt-1.5", required: c.obligatorio, "aria-invalid": error ? (true as const) : undefined, "aria-describedby": descritoPor };
        return (
          <div key={c.nombre} className={c.ancho ? "sm:col-span-2" : undefined}>
            <label htmlFor={idCampo} className="block text-[15px] font-bold text-marino">
              <T t={c.etiqueta} />{" "}
              <span className="font-medium text-gris">
                <T t={c.obligatorio ? TXT.obligatorio : TXT.opcional} />
              </span>
            </label>
            {c.tipo === "lista" ? (
              /* En una lista, elegir ya es terminar: se revisa al cambiar. El valor es el texto en el idioma elegido. */
              <select
                {...comun}
                defaultValue=""
                onChange={(e) => {
                  /* El valor se lee ya: dentro de `setErrores` el evento ha caducado. */
                  const fallo = validar(c, e.currentTarget.value);
                  setErrores((prev) => ({ ...prev, [c.nombre]: fallo }));
                }}
              >
                <option value="" disabled={c.obligatorio}>
                  {TXT.elige[idioma]}
                </option>
                {c.opciones?.map((o) => (
                  <option key={o.es} value={o[idioma]}>
                    {o[idioma]}
                  </option>
                ))}
              </select>
            ) : c.tipo === "area" ? (
              <textarea {...comun} rows={3} className="campo mt-1.5 resize-y" />
            ) : (
              <input {...comun} type={c.tipo === "telefono" ? "tel" : "text"} inputMode={c.tipo === "numero" ? "decimal" : c.tipo === "telefono" ? "tel" : undefined} autoComplete={c.autoComplete ?? "off"} />
            )}
            {c.ayuda ? (
              <p id={`${idCampo}-ayuda`} className="mt-1.5 text-[14px] text-gris">
                <T t={c.ayuda} />
              </p>
            ) : null}
            {error ? (
              <p id={`${idCampo}-error`} className="mt-1.5 text-[14px] font-semibold text-error">
                <T t={error} />
              </p>
            ) : null}
          </div>
        );
      })}

      {def.aviso ? (
        <p className="flex items-start gap-2.5 border border-linea bg-niebla p-3 text-[15px] leading-relaxed text-marino sm:col-span-2">
          <Paperclip aria-hidden className="mt-0.5 size-5 shrink-0 text-marca-oscuro" strokeWidth={1.75} />
          <span>
            <T t={def.aviso} />
          </span>
        </p>
      ) : null}

      <div
        className="sm:col-span-2"
        onPointerDownCapture={() => {
          pulsandoBoton.current = true;
        }}
        onPointerUpCapture={() => {
          pulsandoBoton.current = false;
        }}
        onPointerCancelCapture={() => {
          pulsandoBoton.current = false;
        }}
        onPointerLeave={() => {
          pulsandoBoton.current = false;
        }}
      >
        <Boton type="submit" size="lg" icon={<Send aria-hidden />} className="w-full sm:w-auto">
          <T t={def.enviar} />
        </Boton>
      </div>

      <div role="status" className="text-[14px] leading-relaxed text-gris sm:col-span-2">
        {enlace ? (
          <p>
            <T t={TXT.abierto} />{" "}
            <a href={enlace} target="_blank" rel="noopener noreferrer" data-enlace-whatsapp className="font-bold text-marca-oscuro underline underline-offset-4">
              <T t={TXT.abrir} />
            </a>
          </p>
        ) : (
          <p>
            <T t={TXT.noGuarda} />
          </p>
        )}
      </div>
    </form>
  );
}
