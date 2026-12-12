# Notas de la demo de Grada Sports

## Hecho (versión 3)

- Portada nueva: animación del logotipo (2,2 s, una vez por sesión, se salta), cuatro botones que
  llevan a cada apartado, asistente que presupuesta, mapa de Galicia y preguntas frecuentes.
- Un mini-sitio por apartado: `/box`, `/instalaciones`, `/concellos`, `/catalogo`, con menú desplegable.
- Ficha de producto con medidas, peso, material y «para quién vale».
- Lista de presupuesto (se guarda en el navegador) y un solo botón flotante de WhatsApp.
- Castellano y gallego con selector.

## Decisiones

- Idioma: diccionario en la página, no rutas `/gl/...`. Menos riesgo y no duplica 112 páginas.
  Cuando la web sea la real, conviene pasar a rutas por idioma para que Google vea el gallego.
- Medidas, peso y material salen solo del catálogo de Grada. No se usa la tabla «variantes» como
  medida del producto: parece la medida del bulto de envío.
- No se volvió a ejecutar `scripts/generar_datos.py`: borra las fotos y necesita descargarlas otra vez.

## Datos que hay que pedir a Laura (`[DATO PENDIENTE]` en la web)

1. Plazos habituales de entrega.
2. Qué incluye el montaje y qué no.
3. Coste del transporte y zonas de reparto.
4. Formas de pago, anticipo y financiación.
5. Zonas a las que se desplaza para medir y si la visita tiene coste.
6. Horario para devolver llamadas.
7. Concellos: certificados y normativa de cada producto.
8. Concellos: validez del presupuesto, datos fiscales y factura electrónica.
9. Concellos: cómo se formaliza el pedido y qué documentación aporta.
10. Concellos: plazo de entrega y de montaje.
11. Aviso legal, privacidad y cookies.
12. Fotos, nombre y material del caso de O Carballiño.
13. Peso y material de los productos que no lo traen en el catálogo (86 y 67 de 96), y medidas de 33.

## Falta revisar con Laura

- Regla de «para quién vale» y los metros de la calculadora (cardio desde 100 m², trineo desde 250 m²).
- Los tres paquetes de `/box` y todos los textos en gallego.
- Las descripciones de las 7 secciones del catálogo siguen solo en castellano.
