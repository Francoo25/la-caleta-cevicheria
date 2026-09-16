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

## Pendiente

- Documentar como repo de GitHub si se decide publicar (aún no inicializado como git).
