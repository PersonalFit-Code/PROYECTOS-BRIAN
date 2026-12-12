# Grada Sports · demo de la web

Demo para enseñar a Laura (Grada Sports) cómo sería su web. La prepara neuro·node.
**No es la web final.** No vende, no tiene precios y no envía formularios a ningún servidor.
El objetivo de la web es uno: que la encuentren y le pidan presupuesto por WhatsApp.

## Cómo arrancarla

```bash
npm install
npm run dev        # abre http://localhost:3000
```

Antes de dar un cambio por bueno:

```bash
npm run typecheck && npm run lint && npm run build
```

## Páginas

- `/` Portada con poco scroll: una pantalla con el logotipo (animación de entrada la primera vez de
  la sesión) y cuatro botones de cristal que llevan a cada apartado. Debajo, solo tres bloques:
  el asistente que presupuesta, el mapa de Galicia y las preguntas frecuentes.
- `/box`, `/instalaciones`, `/concellos`, `/catalogo` Un mini-sitio por apartado, con su portada y
  su menú desplegable de subapartados. Serán subdominios. Textos en `src/data/apartados.ts`.
  `/equipa-tu-box` redirige a `/box`.
- `/categoria/[slug]` Las 7 secciones del catálogo, con filtro por grupo.
- `/producto/[slug]` Ficha: qué es, medidas, «para quién vale» y botón de WhatsApp.

El contacto es UN botón flotante de WhatsApp. Ningún formulario envía nada a un servidor: todos
montan un mensaje y abren WhatsApp. La lista de presupuesto se guarda en el navegador.

## Idiomas

Castellano y gallego con un diccionario en la propia página (`src/i18n/`). Cada texto fijo se pinta
en los dos idiomas y el CSS enseña el que toca según el `lang` de `<html>`. La elección se guarda en
el navegador. `?lang=gl` o `?lang=es` en la dirección la fija. Los nombres y las descripciones de
producto no se traducen. Los títulos de pestaña siguen en castellano.

## Datos e imágenes

`src/data/catalogo.ts` y las imágenes de `public/` se generan con un script. No se editan a mano.

```bash
python3 scripts/generar_datos.py --origen /ruta/a/grada-cat
```

La carpeta de origen lleva `cats.json`, `products.json`, `packs/scenes.json` y `logo-blue.png`
(el catálogo real de Grada). El script necesita Python 3 con Pillow. Descarga de
`catalogo.gradasports.es` solo los paquetes de fotos que hacen falta.

## Qué es real y qué es de muestra

Real (sale de su catálogo y de su web):

- Las 7 secciones, sus grupos y los productos, con sus fotos, textos y especificaciones.
- Los colores, el teléfono 605 220 032 y el correo.
- Los textos «Equipamos gimnasios, boxes…» y «Precios, disponibilidad y plazos bajo consulta».

De muestra o pendiente:

- Solo hay una selección de 96 productos de los 4.043 del catálogo.
- El caso de O Carballiño es un hueco: `[FOTOS PENDIENTES: caso de O Carballiño]`.
- El logotipo está redibujado en código con la letra de la web (`src/components/ui/Logotipo.tsx`).
  No es su logo oficial: es una propuesta para la demo.
- Los textos de los apartados, del asistente y de las preguntas frecuentes son una propuesta, en
  castellano y en gallego. Laura los tiene que revisar.
- Lo que falta por preguntar a Laura sale en la web como `[DATO PENDIENTE]` (lista en `NOTAS.md`).
- «Para quién vale» y la lista de la calculadora salen de una regla por categoría
  (`src/lib/ficha.ts`, `src/data/asistente.ts`). Son orientativas.
- Aviso legal, privacidad y cookies: marcados como `[DATO PENDIENTE]` en el pie.
- Las fotos de ambiente miden unos 700 px. En pantallas grandes se ven algo blandas:
  hacen falta fotos propias más grandes.
- No hay opiniones ni cifras: no se inventa ninguna.

## Avisos

- Cinta fija «Demo de neuro·node para Grada Sports · contenido de muestra» en todas las páginas.
- Cabecera `X-Robots-Tag: noindex, nofollow`: los buscadores no la indexan.
- No está desplegada. Eso lo decide Brian.
