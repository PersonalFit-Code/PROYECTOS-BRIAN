# Guía para llevar la web de 720 GYM CLUB

Esta guía explica, sin tecnicismos, cómo cambiar el contenido de la web: horarios, cuotas,
textos, fotos y logos. No hace falta tocar el diseño.

## Cómo funciona

1. Haces un cambio en este repositorio (tú mismo o pidiéndoselo a Claude Code).
2. El cambio se guarda en una **rama** (una copia de trabajo), no en la web real.
3. Vercel crea una **dirección de prueba** para ver cómo queda.
4. Cuando está bien, se pasa a la rama principal y la web real se actualiza sola en un par de minutos.

Si algo sale mal, se vuelve a la versión anterior. La web pública no se rompe por probar.

## La forma fácil: pedírselo a Claude Code

Abre el repositorio en Claude Code (claude.ai/code) y escribe lo que quieres, por ejemplo:

- «Cambia el horario de Yoga: lunes 09:30–10:30 y 20:15–21:15.»
- «Pon esta foto como principal en la ficha de Capoeira.» (adjuntando la foto)
- «Sube la cuota de Krav Maga a 45 €/mes.»
- «Añade a Luis una foto en el equipo de gimnasia.»

Pídele siempre que **te enseñe cómo queda antes de publicar**.

## Dónde está cada cosa (por si lo cambias a mano)

| Qué quieres cambiar | Archivo |
|---|---|
| Textos, profesores, horarios y cuotas de cada actividad | `src/data/conceptos.ts` |
| La tabla semanal de la página «Horarios» | `src/data/horario-semanal.ts` |
| Lista de fotos (nombre y descripción de cada una) | `src/data/fotos.ts` |
| Las fotos en sí | `public/fotos/` |
| Retratos de profesores | `public/fotos/equipo/` |
| Logos de actividades y clubes | `public/sellos/` |
| Teléfono, dirección, horario del gimnasio, redes | `src/data/negocio.ts` |
| Preguntas frecuentes | `src/data/preguntas.ts` |
| Reseñas de Google que se muestran | `src/data/resenas.ts` |
| Textos legales | `src/app/legal/[slug]/page.tsx` |

### Importante: un horario se cambia en dos sitios

El horario de una actividad aparece en **su ficha** (`conceptos.ts`) y en la **tabla semanal**
(`horario-semanal.ts`). Si cambias uno, cambia también el otro.

### Fotos

- Formato horizontal para la foto principal de una ficha; en las galerías valen también verticales.
- Mejor de 1200 a 1600 píxeles de ancho y menos de 500 KB.
- Nombres sin espacios, tildes ni mayúsculas: `capoeira-roda.webp`, no `Foto Capoeira 2.JPG`.
- Solo fotos reales del centro y con permiso de quien sale, sobre todo si hay menores.

### Logos

Cuadrados, en blanco sobre fondo negro y sin esquinas blancas, para que todos se vean iguales.

## Reglas de la casa

- No inventar datos: si falta un precio o un horario, se deja sin poner.
- El precio va lo último en cada ficha: qué es → quién lo imparte → horarios → cuotas.
- El naranja de la marca es `#D77455` y solo se usa sobre fondos claros.
- Lema: «Entrena. Cuídate. Creciendo.»
- Nunca subir contraseñas ni claves a este repositorio.

## Si algo sale mal

No pasa nada: no borres ni fuerces. Escribe a neuro·node y se vuelve a la versión anterior.
