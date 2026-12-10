# v2 - rediseño con Hallmark (rama `v2-hallmark`)

Esta rama rehace la presentación del sitio con la skill de diseño [Hallmark](https://github.com/nutlope/hallmark) (tema Solstice, rediseño completo). Es una propuesta para comparar con la v1.

- **v1 (la pizarra, vigente):** https://francoo25.github.io/la-caleta-cevicheria/
- **v2 (propuesta, en subcarpeta, marcada `noindex`):** https://francoo25.github.io/la-caleta-cevicheria/v2/

La v2 se publica compilada en la carpeta `v2/` de `master`; su código fuente vive en esta rama (`v2-hallmark`), porque el `web/` de `master` sigue siendo el de la v1.

## Qué cambió

| | v1 (master) | v2 (esta rama) |
|---|---|---|
| Mundo | Pizarra oscura, tiza, Permanent Marker | Papel crema, tinta marrón, serif Yeseva One, un solo rojo bermellón |
| Hero | Título centrado, arco de texto, etiqueta "Abierto ahora" | Título grande a la izquierda y foto cuadrada a la derecha |
| Carta | Tarjeta de papel con cinta y sello | Recuadro con borde doble, sombra dura y precios en serif, junto a una foto |
| Ubicación | Mapa dibujado decorativo | Banda marrón con dirección y horario en filas, y el estado abierto/cerrado |
| Contacto y pie | Texto centrado y ola de tiza | Frase grande con botón; pie en tres columnas |
| Movimiento | Reveal blur a foco, polvo de tiza, subrayado animado | Sin reveals; solo transiciones cortas de hover |

Capturas en `docs/v2/` (`v1-pizarra-1440.png` es el antes).

## Qué se conservó

Todo el contenido (carta, precios, dirección, horario, textos), los enlaces a WhatsApp y a Maps, la lógica de abierto/cerrado (`isOpenNow`, ahora en `Location.jsx`) y el menú móvil.

## Qué se quitó o se movió

- Se quitaron: el sello "Mercado del día / Chorrillos · Lima", el arco de texto como elemento, el ícono de pez por categoría, el mapa dibujado y la ola del pie.
- "Pescado fresco todos los días" pasó a ser el pie de la foto del hero.
- "Abierto ahora" pasó del hero a la sección de ubicación, sin el punto de estado.
- `Reveal.jsx` se mantiene con la misma API pero ya no anima. Los botones de header, hero y contacto usan CSS en vez de Framer Motion, y el menú móvil anima opacidad y posición en lugar de la altura.

## Sistema de diseño (Solstice)

Tokens en `web/src/styles/tokens.css`; reglas base en `base.css`; el sello de Hallmark y su crítica están en las primeras líneas de `global.css`.

- Papel `oklch(94% 0.03 80)`, tinta `oklch(27% 0.05 50)`, bermellón `oklch(54% 0.20 24)` (única acción), dorado solo en filetes.
- Tipografía: Yeseva One (títulos y precios), Archivo (texto), Archivo Narrow (letra pequeña y botones).
- Recuadros cuadrados con sombra dura; botones en píldora.
- Se añadieron `--color-accent-hover` y `--color-accent-active` al bloque de tokens.

## Fotos: reemplazo pendiente

Las dos fotos son de la biblioteca de Hallmark (Wikimedia Commons) y están **como reemplazo**: son de mercados de México y Japón, no de Perú ni del local. Se acreditan en el pie (CC BY-SA 3.0, Tomascastelazo y MichaelMaggs) y están definidas en `web/src/data/content.js` (`photos`). Hay que cambiarlas por fotos propias antes de publicar; al hacerlo se quitan sus créditos del pie.

## Verificación

- Linter de Hallmark (`sloplint --render`): de 25 FAIL y 8 REFLEX en la v1 a 0 y 0 en la v2.
- Control "kept": 8 de 8 encabezados, 3 de 3 handlers, 2 de 2 cifras; los enlaces y campos que faltan están registrados como eliminados en el sello.
- `oxlint` y `vite build` pasan. La revisión con un subagente en contexto limpio dio "fix" con 8 hallazgos; se aplicaron los reales (botón flotante, color del estado abierto, doble regla, nota de precios) y quedaron como notas la luz fría de las fotos y los titulares genéricos.
- Pendiente: revisar en dispositivo real y con fotos propias.

## Cómo probarla y publicarla

```
git checkout v2-hallmark
cd web
npm install
npm run dev     # http://localhost:5173/la-caleta-cevicheria/
```

`npm run build:v2` compila la v2 en `v2/` (con `base: /la-caleta-cevicheria/v2/`, modo `v2` de `vite.config.js`) sin tocar el `index.html` ni el `/bundle` de la raíz. Para publicar un cambio de la v2: compilar en esta rama y llevar la carpeta `v2/` a `master` (`git checkout v2-hallmark -- v2`). El `npm run build` normal sigue compilando la v1 en la raíz desde `master`.

Si se adopta la v2: cambiar las fotos, reescribir `DESIGN.md`, hacer merge a `master`, quitar el `noindex` de `web/index.html` y compilar en la raíz con `npm run build`.

`DESIGN.md` y `PRODUCT.md` describen la v1 (pizarra). Si la v2 se adopta, hay que reescribir `DESIGN.md` con el sistema de arriba.
