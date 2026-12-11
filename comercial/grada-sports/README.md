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

- `/` Portada de una sola pantalla: cuatro botones arriba y el logotipo en grande. Cada botón abre
  su panel ahí mismo (`/#box`, `/#instalaciones`, `/#concellos`, `/#catalogo`). Los nombres de
  los botones, los textos de los paneles y los mensajes de WhatsApp están en `src/data/paneles.ts`.
- `/categoria/[slug]` Las 7 secciones del catálogo, con filtro por grupo.
- `/producto/[slug]` Ficha con descripción, especificaciones y botón de WhatsApp.
- `/equipa-tu-box` Para quien abre un box o un gimnasio. Con formulario de presupuesto.
- `/instalaciones` Pádel, pabellones, suelos, porterías y redes. Con el mismo formulario.

El formulario no guarda nada. Monta un mensaje y abre WhatsApp con el texto ya escrito.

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
- Los textos de los paneles de la portada (box, instalaciones, concellos, catálogo) son una propuesta.
  Laura los tiene que revisar.
- Aviso legal, privacidad y cookies: marcados como `[PENDIENTE]` en el pie.
- Las fotos de ambiente miden unos 700 px. En pantallas grandes se ven algo blandas:
  hacen falta fotos propias más grandes.
- No hay opiniones ni cifras: no se inventa ninguna.

## Avisos

- Cinta fija «Demo de neuro·node para Grada Sports · contenido de muestra» en todas las páginas.
- Cabecera `X-Robots-Tag: noindex, nofollow`: los buscadores no la indexan.
- No está desplegada. Eso lo decide Brian.
