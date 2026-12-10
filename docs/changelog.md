# Changelog

## 2026-09-16 - Primera versión del sitio

- Construido el sitio completo de una sola página: Hero, La carta, Ubicación, Contacto.
- Dirección visual "La Pizarra del Muelle": toda la página vive sobre una pizarra de mercado; el papel aparece solo como tarjetas pegadas a ella (carta, mapa).
- Botón flotante de WhatsApp, indicador dinámico "Abierto/Cerrado ahora" según la hora de Lima, menú móvil.
- Ícono de WhatsApp reemplazado por una versión más nítida a tamaños pequeños.
- Corregido bug de contraste en el H2 de contacto (texto oscuro sobre fondo oscuro).
- Rediseño estructural para evitar el fondo crema de página completa (cliché de "IA cream background" detectado por el hook de diseño).

## 2026-09-16 - Evolución de dinamismo (estudio de referencias)

- Estudiada la interacción real (scroll-through + inspección CSS/JS) de Pier88 Coast y otras 4 referencias.
- Agregado: reveal blur→foco, deriva ambiental del polvo de tiza, frase en arco sobre el título, tipografía display más grande, hero a mayor ancho.
- Corregido: el sistema de reveal-on-scroll no tenía ningún elemento marcado con `data-reveal` (nunca se activaba).
- Descartado: integración de Lenis (scroll suave) - no funcionaba en este entorno y rompía la navegación por anclas.

## 2026-09-18 - Reconstrucción del sitio con React + Vite + Framer Motion

- Reconstruido el sitio completo en un proyecto Vite + React (`/web`), usando Framer Motion para toda la animación: reveal blur→foco (`whileInView`, mismo timing que la v1), parallax del polvo de tiza, dibujo del subrayado del hero, hover/tap de los botones, menú móvil con `AnimatePresence`. Mismo contenido, copy, carta y dirección visual "La Pizarra del Muelle" que la v1; mismos tokens de `DESIGN.md`.
- `web/vite.config.js` con `base: "/la-caleta-cevicheria/"` desde el inicio (GitHub Pages de proyecto), evitando desde el arranque el bug de pantalla en blanco que sí ocurrió primero en `farodev-site` (ver `docs/decisions.md`).
- Corregido antes de confirmar el cambio: el CTA "Pedir por WhatsApp" del header aparecía también en mobile superpuesto al botón de menú - mismo bug de orden de imports CSS (`.btn` global ganándole al `display: none` del módulo) ya documentado y resuelto en `farodev-site`.
- La versión anterior (HTML/CSS/JS plano, sin build step) queda archivada en `archive/index-v1.html` como referencia histórica. De ahora en adelante los cambios al sitio se hacen en `web/src/` y se compilan con `npm run build`.
- Verificado con Playwright en desktop (1400px), tablet (800px) y mobile (390px): sin errores de consola ni requests fallidos, reveal/hover/menú móvil funcionando.

## 2026-12-10 - v2: rediseño con Hallmark (rama `v2-hallmark`, sin publicar)

- Rediseño completo de la presentación con la skill Hallmark (tema Solstice): papel crema, tinta marrón, serif Yeseva One y un solo bermellón, en lugar de la pizarra. Mismo contenido, enlaces y lógica de abierto/cerrado.
- Hero con foto, carta como recuadro de papel con precios en serif, banda marrón de ubicación, cierre con frase grande y pie en tres columnas.
- Se quitaron el sello, el arco de texto, el mapa dibujado, la ola y los reveals con blur. "Abierto ahora" pasó a la sección de ubicación.
- Linter de Hallmark: de 25 FAIL y 8 REFLEX a 0 y 0. Ver `docs/v2-hallmark.md`.
- Fotos de reemplazo de Wikimedia Commons (con crédito en el pie); hay que cambiarlas por fotos propias antes de publicar.
- Publicada en la subcarpeta `/v2/` (`https://francoo25.github.io/la-caleta-cevicheria/v2/`, con `noindex`). La raíz sigue en la v1.
