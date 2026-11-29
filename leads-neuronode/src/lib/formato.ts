/** Junta clases, saltando las vacías. */
export function cx(...partes: (string | false | null | undefined)[]): string {
  return partes.filter(Boolean).join(" ");
}

/** Teléfono español legible: 988123456 → 988 12 34 56. */
export function telefonoBonito(t: string | null): string {
  if (!t) return "";
  const d = t.replace(/\D/g, "");
  if (d.length !== 9) return t;
  return `${d.slice(0, 3)} ${d.slice(3, 5)} ${d.slice(5, 7)} ${d.slice(7)}`;
}

/** Solo los dígitos del teléfono, con el prefijo de España si no trae otro: 988123456 → 34988123456. */
export function telefonoInternacional(t: string | null): string | null {
  if (!t) return null;
  const limpio = t.trim();
  const d = limpio.replace(/\D/g, "");
  if (!d) return null;
  if (limpio.startsWith("+") || limpio.startsWith("00")) return d.replace(/^00/, "");
  return d.length === 9 ? `34${d}` : d;
}

/** Enlace para llamar. */
export function enlaceLlamar(t: string | null): string | null {
  const d = telefonoInternacional(t);
  return d ? `tel:+${d}` : null;
}

/** Enlace para abrir un chat de WhatsApp con ese número. */
export function enlaceWhatsapp(t: string | null): string | null {
  const d = telefonoInternacional(t);
  return d ? `https://wa.me/${d}` : null;
}

/** Enlace de correo, solo si parece un correo de verdad (lo que viene de fuera no puede colar otra cosa). */
export function enlaceCorreo(e: string | null): string | null {
  if (!e) return null;
  const c = e.trim();
  return /^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(c) ? `mailto:${c}` : null;
}

/** Quita el protocolo y la barra final para enseñar una web: https://www.x.es/ → x.es */
export function webCorta(u: string | null): string {
  if (!u) return "";
  return u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

/** Solo deja pasar enlaces http(s): lo que venga de un CSV no puede acabar en un `javascript:`. */
export function enlaceSeguro(u: string | null): string | null {
  if (!u) return null;
  try {
    const url = new URL(u);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

const FECHA = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });
export function fechaHora(iso: string): string {
  return FECHA.format(new Date(iso));
}

/** Texto sin tildes, en minúsculas y sin signos: para comparar nombres y evitar duplicados. */
export function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
