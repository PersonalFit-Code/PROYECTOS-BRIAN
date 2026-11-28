/**
 * Datos del perfil de Instagram que la tanda de la noche deja en las notas, con este formato:
 * «Seguidores: 52.600 · Palabra: comenta INFO · Vende: mentoría · Ciudad: Madrid».
 * Se leen de ahí para no tener que cambiar la base de datos.
 */
export type Perfil = { seguidores?: string; palabra?: string; vende?: string; ciudad?: string };

const CLAVES: Record<string, keyof Perfil> = { seguidores: "seguidores", palabra: "palabra", vende: "vende", ciudad: "ciudad" };

export function leerPerfil(notas: string | null | undefined): Perfil {
  const p: Perfil = {};
  if (!notas) return p;
  for (const trozo of notas.split(/·|\n/)) {
    const m = trozo.match(/^\s*([A-Za-záéíóú]+)\s*:\s*(.+?)\s*$/);
    if (!m) continue;
    const clave = CLAVES[m[1].toLowerCase()];
    if (clave && !p[clave]) p[clave] = m[2].slice(0, 80);
  }
  return p;
}

const TRES_DIAS = 3 * 24 * 60 * 60 * 1000;

/** ¿Le escribimos hace más de 3 días y sigue sin contestar? Entonces toca volver a escribirle. */
export function tocaVolver(estado: string, contactos: { creado: string }[] | null | undefined, ahora = Date.now()): boolean {
  if (estado !== "esperando" || !contactos?.length) return false;
  const ultimo = Math.max(...contactos.map((c) => Date.parse(c.creado)).filter(Number.isFinite));
  return Number.isFinite(ultimo) && ahora - ultimo > TRES_DIAS;
}
