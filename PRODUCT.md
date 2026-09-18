# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + Framer Motion (proyecto fuente en `/web`), compilado a HTML/CSS/JS estático que se publica desde la raíz del repo - sigue sin backend ni panel de administración (consistente con el paquete Estándar de FaroDev que este sitio demuestra - 3 a 5 páginas, sin contenido editable con frecuencia), solo cambió de "escrito a mano" a "compilado con un bundler" para poder usar Framer Motion y componentes de 21st.dev/magic (ver `TOOLS.md`), siguiendo el mismo cambio ya hecho en `farodev-site`. La versión anterior sin build step queda archivada en `archive/index-v1.html` (ver `docs/decisions.md`).

## Users

Comensales de Chorrillos (Lima) y alrededores buscando dónde comer cebiche/comida marina, que llegan al sitio para ver la carta, ubicación y horario antes de ir o pedir por WhatsApp. Secundariamente, sirve como pieza de portafolio de FaroDev para mostrar el paquete Estándar a futuros clientes de negocios locales.

## Product Purpose

Sitio de ejemplo ficticio ("La Caleta Cevichería") construido por FaroDev para su propio portafolio, demostrando el paquete Estándar (varias secciones, SEO básico, integración con redes). Dentro de su propia narrativa, funciona como el sitio real de un restaurante de barrio: comunica la carta, ubicación y contacto directo por WhatsApp.

## Positioning

Cevichería de barrio con pescado del día y sazón familiar, no una cadena. El argumento no es lujo sino frescura y cercanía: ubicación en Chorrillos, cerca del mar, con precios de negocio de barrio (no de restaurante turístico).

## Operating Context

- Distrito: Chorrillos, Lima (ficticio, coherente con una cevichería costera).
- Horario típico de cevichería peruana: almuerzo (aprox. 11:00 am - 5:00 pm), cerrado en la noche.
- Contacto principal: WhatsApp directo para pedidos/reservas, igual que el patrón ya usado en el sitio de FaroDev.
- Todo el contenido (carta, precios, dirección exacta, teléfono) es ficticio, creado para esta demo de portafolio - no representa un negocio real.

## Capabilities and Constraints

- Alcance del paquete Estándar a demostrar: 3-5 páginas o secciones, SEO básico, integración con redes sociales.
- No requiere panel de administración, reservas online ni carrito (eso corresponde al paquete "Con funcionalidad", no al Estándar).
- Es contenido de demostración: los platos, precios y datos de contacto son inventados y deben sentirse realistas, sin usar el nombre o los datos de un negocio real existente.

## Evidence on Hand

- Ninguna evidencia real: todo el contenido (carta, fotos, testimonios) se genera como demo creíble para portafolio. No se presentan como testimonios reales de clientes.

## Product Principles

1. El sitio debe leerse como el sitio real de un restaurante de barrio, no como una plantilla genérica - la credibilidad del ejemplo es lo que vende el paquete Estándar de FaroDev.
2. Frescura y cercanía sobre lujo: la cevichería es accesible, familiar, no un restaurante turístico de precios altos.
3. WhatsApp como canal de contacto principal, consistente con el resto del portafolio de FaroDev.
4. Todo el contenido ficticio debe ser plausible pero no debe imitar a un negocio real existente en Chorrillos.
