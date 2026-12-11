"use client";

import { useId, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { MessageCircle, Send } from "lucide-react";
import Boton from "@/components/ui/Boton";
import { NEGOCIO, enlaceWhatsApp } from "@/data/negocio";

type Variante = "box" | "instalaciones";
type Campo = "tipo" | "metros" | "necesidad" | "nombre" | "telefono";

const TEXTOS: Record<Variante, { saludo: string; tipoEtiqueta: string; tipos: string[]; necesidadAyuda: string }> = {
  box: {
    saludo: "Hola, quiero un presupuesto para equipar mi centro.",
    tipoEtiqueta: "Tipo de centro",
    tipos: ["Box de CrossFit", "Gimnasio funcional", "Gimnasio", "Estudio o sala de entrenamiento", "Otro"],
    necesidadAyuda: "Por ejemplo: racks, barras y discos, suelo de caucho, cardio, fecha de apertura.",
  },
  instalaciones: {
    saludo: "Hola, quiero un presupuesto para una instalación deportiva.",
    tipoEtiqueta: "Tipo de instalación",
    tipos: ["Pista de pádel", "Pabellón", "Suelo deportivo", "Porterías y redes", "Canastas", "Otra"],
    necesidadAyuda: "Por ejemplo: cambiar el césped de dos pistas de pádel, porterías y redes para el campo, plazo.",
  },
};

const ORDEN: Campo[] = ["tipo", "metros", "necesidad", "nombre", "telefono"];

/** Devuelve el mensaje de error de un campo, o cadena vacía si está bien. */
function validar(campo: Campo, valor: string): string {
  const v = valor.trim();
  switch (campo) {
    case "tipo":
      return v ? "" : "Elige una opción de la lista.";
    case "metros":
      if (!v) return "";
      return /^\d{1,6}$/.test(v) ? "" : "Escribe solo el número de metros, sin letras. Por ejemplo: 300.";
    case "necesidad":
      return v.length >= 5 ? "" : "Cuéntanos qué necesitas, aunque sea en una frase.";
    case "nombre":
      return v.length >= 2 ? "" : "Escribe tu nombre.";
    case "telefono": {
      if (!v) return "Escribe tu teléfono para que podamos contestarte.";
      const digitos = v.replace(/[\s().-]/g, "").replace(/^(\+34|0034)/, "");
      return /^[6-9]\d{8}$/.test(digitos) ? "" : "El teléfono debe tener 9 cifras. Por ejemplo: 600 123 456.";
    }
  }
}

/**
 * Formulario de presupuesto. No envía nada a ningún servidor: al enviar, monta el mensaje con lo
 * rellenado y abre WhatsApp, que es por donde atiende Grada.
 *
 * Accesibilidad: cada campo tiene su etiqueta visible encima; los obligatorios lo dicen en la
 * etiqueta; se valida al salir del campo y al enviar (nunca en cada tecla); el error se une al
 * campo con `aria-describedby` y `aria-invalid`, y al enviar con fallos el foco va al primero.
 */
export default function FormularioPresupuesto({ variante }: { variante: Variante }) {
  const t = TEXTOS[variante];
  const id = useId();
  const [errores, setErrores] = useState<Partial<Record<Campo, string>>>({});
  const [enlace, setEnlace] = useState<string | null>(null);

  /* Mientras se pulsa un botón del formulario no se valida al salir del campo: el mensaje de error
     que aparece o desaparece mueve el botón justo debajo del dedo y la pulsación se pierde. Al
     enviar se valida todo igualmente. */
  const pulsandoBoton = useRef(false);

  /* Un solo manejador en el formulario (en React, `onBlur` sube desde los campos). */
  const alSalir = (e: FocusEvent<HTMLFormElement>) => {
    if (pulsandoBoton.current) return;
    const control = e.target as unknown as HTMLInputElement;
    if (!ORDEN.includes(control.name as Campo)) return;
    const campo = control.name as Campo;
    const error = validar(campo, control.value);
    setErrores((prev) => ({ ...prev, [campo]: error }));
  };

  const alEnviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formulario = e.currentTarget;
    const datos = new FormData(formulario);
    const valor = (c: Campo) => String(datos.get(c) ?? "").trim();
    const nuevos: Partial<Record<Campo, string>> = {};
    for (const c of ORDEN) nuevos[c] = validar(c, valor(c));
    setErrores(nuevos);
    const primero = ORDEN.find((c) => nuevos[c]);
    if (primero) {
      setEnlace(null);
      (formulario.elements.namedItem(primero) as HTMLElement | null)?.focus();
      return;
    }
    const lineas = [
      t.saludo,
      `${t.tipoEtiqueta}: ${valor("tipo")}`,
      valor("metros") ? `Metros: ${valor("metros")} m²` : "",
      `Qué necesito: ${valor("necesidad")}`,
      `Nombre: ${valor("nombre")}`,
      `Teléfono: ${valor("telefono")}`,
    ].filter(Boolean);
    const url = enlaceWhatsApp(lineas.join("\n"));
    setEnlace(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  /** Atributos comunes de un campo: unen el control con su error y su ayuda. */
  const attrs = (campo: Campo, ayuda = false) => {
    const error = errores[campo];
    const descritoPor = [ayuda ? `${id}-${campo}-ayuda` : "", error ? `${id}-${campo}-error` : ""].filter(Boolean).join(" ");
    return {
      id: `${id}-${campo}`,
      name: campo,
      className: "campo mt-1.5",
      "aria-invalid": error ? (true as const) : undefined,
      "aria-describedby": descritoPor || undefined,
    };
  };

  const etiqueta = (campo: Campo, texto: string, opcional = false) => (
    <label htmlFor={`${id}-${campo}`} className="block text-[15px] font-bold text-marino">
      {texto} <span className="font-medium text-gris">{opcional ? "(opcional)" : "(obligatorio)"}</span>
    </label>
  );

  const error = (campo: Campo) =>
    errores[campo] ? (
      <p id={`${id}-${campo}-error`} className="mt-1.5 text-[14px] font-semibold text-error">
        {errores[campo]}
      </p>
    ) : null;

  return (
    <form onSubmit={alEnviar} onBlur={alSalir} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        {etiqueta("tipo", t.tipoEtiqueta)}
        {/* En una lista, elegir ya es terminar: se revisa al cambiar, no hace falta salir del campo. */}
        <select {...attrs("tipo")} required defaultValue="" onChange={(e) => {
            const error = validar("tipo", e.currentTarget.value);
            setErrores((prev) => ({ ...prev, tipo: error }));
          }}>
          <option value="" disabled>
            Elige una opción
          </option>
          {t.tipos.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {error("tipo")}
      </div>

      <div>
        {etiqueta("metros", "Metros cuadrados", true)}
        <input {...attrs("metros")} type="text" inputMode="numeric" autoComplete="off" />
        {error("metros")}
      </div>

      <div className="sm:col-span-2">
        {etiqueta("necesidad", "Qué necesitas")}
        <textarea {...attrs("necesidad", true)} required rows={4} className="campo mt-1.5 resize-y" />
        <p id={`${id}-necesidad-ayuda`} className="mt-1.5 text-[14px] text-gris">
          {t.necesidadAyuda}
        </p>
        {error("necesidad")}
      </div>

      <div>
        {etiqueta("nombre", "Nombre")}
        <input {...attrs("nombre")} type="text" required autoComplete="name" />
        {error("nombre")}
      </div>

      <div>
        {etiqueta("telefono", "Teléfono")}
        <input {...attrs("telefono")} type="tel" required inputMode="tel" autoComplete="tel" />
        {error("telefono")}
      </div>

      <div
        className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center"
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
        <Boton type="submit" size="lg" icon={<Send aria-hidden />}>
          Pedir presupuesto por WhatsApp
        </Boton>
        <Boton href={NEGOCIO.whatsapp} target="_blank" variant="secundario" size="lg" icon={<MessageCircle aria-hidden />}>
          Prefiero escribir yo
        </Boton>
      </div>

      <div role="status" className="text-[14px] leading-relaxed text-gris sm:col-span-2">
        {enlace ? (
          <p>
            Hemos abierto WhatsApp con tu mensaje ya escrito. Solo falta que pulses enviar. ¿No se ha abierto?{" "}
            <a href={enlace} target="_blank" rel="noopener noreferrer" data-enlace-whatsapp className="font-bold text-marca-oscuro underline underline-offset-4">
              Abrir WhatsApp
            </a>{" "}
            o llama al {NEGOCIO.telefono.display}.
          </p>
        ) : (
          <p>Este formulario no guarda tus datos: abre WhatsApp con el mensaje ya escrito y tú decides si lo envías.</p>
        )}
      </div>
    </form>
  );
}
