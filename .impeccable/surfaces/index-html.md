---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# La Caleta Cevichería — surface brief

## Scope and visitor mode

Sitio de una sola página, modo **Persuade**. Visitante decide si ir/pedir a esta cevichería de barrio.

## Audience, job, action, proof, constraints

- Comensales de Chorrillos (Lima) buscando dónde comer cebiche fresco, decidiendo desde el celular.
- Acción principal: escribir por WhatsApp para pedir/reservar.
- Prueba: carta con precios reales (por plato), ubicación, horario de almuerzo.
- Constraint: todo el contenido es ficticio (demo de portafolio de FaroDev), debe sentirse creíble, nunca inventar reseñas/testimonios reales.
- Paquete a demostrar: Estándar de FaroDev (varias secciones, SEO básico, integración redes).

## Direction contract

**THESIS:** La página se lee como la pizarra de precios pintada a mano en la entrada de una cevichería real — se refuse el hero de foto de plato genérica y la tipografía cursiva de "menú elegante"; en su lugar, urgencia y autenticidad de tiza/marcador escritos hoy mismo.

**OWN-WORLD:** Fondo pizarra verde-negro profundo (no negro puro) como base dominante; tipografía display tipo marcador/tiza blanca y amarilla-tiza como voz principal; tarjetas de contenido en un neutro papel cálido (como un inserto de menú pegado a la pizarra); coral/rojo reservado para un único CTA (WhatsApp) con forma de sello/ticket. Motivo recurrente: un subrayado o círculo de tiza a mano como único recurso de énfasis (nunca gradiente de texto); textura sutil de polvo de tiza en los bordes de las secciones.

**STORY:** El visitante llega como si mirara la pizarra de la entrada: nombre + "hoy hay..." escrito a mano. Al hacer scroll, el menú aparece como zonas de la pizarra por categoría, la ubicación como un mapa/flecha dibujada a mano, el contacto como un ticket sellado con el CTA de WhatsApp.

**FIRST VIEWPORT:** Fondo de pizarra a pantalla completa con textura, wordmark/titular en tipografía de marcador como objeto dominante (no un patrón logo+headline pequeño), una línea de apoyo en tiza más pequeña, CTA de WhatsApp con forma de sello/ticket, etiqueta pequeña "Abierto ahora" en una esquina.

**FORM:** Familia pizarra/mercado de precios pintados a mano — candidato #1 de la lista de 7 (pizarra de precios), elegido por el usuario tras el sorteo de dirección (asignó #7, letrero de neón; el usuario prefirió su propio favorito). Seed key: 5e48d712.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Chosen direction and memorable moment

Momento de firma: el titular del hero se "escribe" con un trazo de tiza animado una sola vez al cargar (un solo momento autorado de movimiento, no scroll-reveals genéricos repetidos en cada sección).

## Unresolved decisions

- Tipografía exacta de marcador/tiza a confirmar durante el build (candidatas: Permanent Marker para display, Work Sans para cuerpo).
- Sin generación de imágenes disponible en este entorno → build code-led, sin ronda de comps; la ambición vive en este contrato y se audita en el finish review.
