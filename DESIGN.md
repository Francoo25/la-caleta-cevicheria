---
name: La Caleta Cevichería
description: Sitio de ejemplo de portafolio (FaroDev) para una cevichería de barrio en Chorrillos, Lima
colors:
  pizarra-profunda: "#16241f"
  pizarra-suave: "#1e332b"
  tiza-blanca: "#f5f1e6"
  tiza-amarilla: "#e8d97a"
  papel-menu: "#f3ecdd"
  papel-menu-suave: "#ece3d0"
  tinta: "#2b2620"
  tinta-suave: "#6b5f4f"
  sello-mercado: "#c1432e"
  sello-mercado-deep: "#9c3120"
  borde-tiza: "rgba(245, 241, 230, 0.18)"
  borde-papel: "#ddd2b8"
typography:
  display:
    fontFamily: "Permanent Marker, Segoe UI, sans-serif"
    fontSize: "clamp(3.25rem, 1.5rem + 6vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.15
  headline:
    fontFamily: "Permanent Marker, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 1.7rem + 1.2vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.15
  title:
    fontFamily: "Permanent Marker, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
  body:
    fontFamily: "Work Sans, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Work Sans, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
rounded:
  sm: "6px"
  md: "10px"
  pill: "999px"
spacing:
  3xs: "0.25rem"
  2xs: "0.5rem"
  xs: "0.75rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "4rem"
  2xl: "6rem"
  3xl: "8rem"
components:
  button-primary:
    backgroundColor: "{colors.sello-mercado}"
    textColor: "{colors.tiza-blanca}"
    rounded: "{rounded.sm}"
    padding: "0.9rem 1.6rem"
  button-primary-hover:
    backgroundColor: "{colors.sello-mercado-deep}"
    textColor: "{colors.tiza-blanca}"
  card-paper:
    backgroundColor: "{colors.papel-menu}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.sm}"
    padding: "2.5rem"
---

# Design System: La Caleta Cevichería

> Este documento describe la **v1** ("La Pizarra del Muelle"), la versión vigente. La propuesta v2 usa otro sistema (papel crema, serif Yeseva One, un solo bermellón, tema Solstice de Hallmark); sus tokens y reglas están en `docs/v2-hallmark.md` y en el código de la rama `v2-hallmark`. Si la v2 se adopta, este archivo se reescribe.

## Overview

**Creative North Star: "La Pizarra del Muelle"**

Todo el sitio vive sobre una pizarra de mercado, como la que un cevichero de barrio escribe cada mañana con el pescado y los precios del día. El fondo es siempre la pizarra oscura; el papel y la tiza aparecen únicamente como objetos pegados a ella (la carta, el mapa), nunca como el fondo de la página completa - esa distinción es la que separa el sistema del cliché genérico de "fondo crema cálido" que domina las interfaces generadas por IA.

Este mundo es una evolución deliberada de una dirección de tiza más silenciosa: se amplió la escala tipográfica, se agregó una frase en arco sobre el título (inspirada en la composición de sitios de restaurantes costeros de autor) y una cinta de papel que "pega" cada tarjeta a la pizarra, para dar más presencia y dinamismo sin abandonar el material original.

**Key Characteristics:**
- La pizarra oscura es el fondo de todo el sitio, nunca solo del hero.
- El papel/crema aparece exclusivamente como tarjetas pegadas a la pizarra (con una cinta de papel visible), nunca como fondo de página.
- Un único trazo de tiza (el subrayado bajo el título) es el recurso de énfasis; nada de texto en gradiente.
- Reveal de contenido en blur → foco al hacer scroll, como si el texto se enfocara al acercarse a leerlo.

## Colors

Paleta de tres roles sobre una base oscura de pizarra: tiza (texto/acento), papel (superficie de tarjetas) y sello (única acción).

### Primary
- **Pizarra Profunda** (#16241f): fondo de toda la página. Ancla oscura y consistente en todas las secciones.
- **Pizarra Suave** (#1e332b): panel del menú móvil, variantes de fondo dentro de superficies oscuras.

### Secondary
- **Tiza Blanca** (#f5f1e6): texto principal sobre la pizarra, títulos.
- **Tiza Amarilla** (#e8d97a): acento de énfasis (palabra destacada en títulos, subrayado de firma, ícono "abierto").

### Tertiary
- **Sello de Mercado** (#c1432e): fondo del único CTA de acción por pantalla (WhatsApp). Siempre con texto tiza-blanca encima.
- **Sello de Mercado Deep** (#9c3120): hover/active del CTA, borde del botón.

### Neutral
- **Papel de Menú** (#f3ecdd): fondo de las tarjetas "pegadas" a la pizarra (carta, mapa). Nunca fondo de página.
- **Papel de Menú Suave** (#ece3d0): variante de superficie de papel.
- **Tinta** (#2b2620): texto sobre superficies de papel.
- **Tinta Suave** (#6b5f4f): texto secundario sobre papel.

### Named Rules
**La Regla de la Pizarra Siempre Visible.** Ninguna sección tiene fondo de papel/crema a pantalla completa. El papel existe solo como objeto (tarjeta) sobre la pizarra, nunca como el lienzo.

**La Regla del Sello Único.** El rojo de sello aparece como máximo una vez por viewport como fondo de botón de acción.

## Typography

**Display Font:** Permanent Marker (con fallback Segoe UI, sans-serif)
**Body Font:** Work Sans (con fallback -apple-system, Segoe UI, Roboto, sans-serif)

**Character:** Permanent Marker aporta la voz de marcador/tiza a mano en títulos y precios; Work Sans mantiene la carta y los párrafos legibles a tamaños de lectura larga. El contraste entre una tipografía "escrita a mano" y una neutra de lectura es lo que separa jerarquías.

### Hierarchy
- **Display** (400, clamp(3.25rem, 1.5rem + 6vw, 6rem), line-height 1.15): H1 del hero.
- **Headline** (400, clamp(2rem, 1.7rem + 1.2vw, 2.75rem)): H2 de cada sección.
- **Title** (400, 1.5rem): H3 de categorías del menú.
- **Body** (400, 1.0625rem, line-height 1.6): párrafos generales.
- **Label** (600, 0.8125rem): captions, badges de estado ("Abierto ahora").

### Named Rules
**La Regla de un Solo Marcador.** Permanent Marker se reserva para títulos y precios; nunca se usa en párrafos largos (fatiga de lectura a tamaño de cuerpo).

## Layout

Contenedor centrado en `max-width: 1140px` con padding lateral (`.wrap`), salvo el hero, cuyo contenido (`.hero-inner`) se permite hasta `1300px` para que la tipografía display respire a mayor ancho, según la referencia de sitios de restaurante costero estudiada durante el proyecto. El hero ocupa `92vh` con el contenido centrado verticalmente. Grillas de dos columnas (carta, ubicación) colapsan a una columna en `860px`.

## Elevation & Depth

Sistema de sombras neutras (derivadas de negro/tinta) con offset y blur suave. Las tarjetas de papel llevan una sombra constante (`shadow-paper`) porque representan un objeto físico apoyado sobre la pizarra, no un estado de interacción; el botón de acción usa una sombra tipo "sello" (offset sólido de 3px) que se reduce al presionar, simulando un botón físico troquelado.

### Shadow Vocabulary
- **shadow-paper** (`0 6px 18px rgba(43,38,32,0.12)`): tarjetas de papel (carta, mapa) - constante, no depende de hover.
- **shadow-chalk** (`0 12px 32px rgba(0,0,0,0.35)`): panel de menú móvil, botón flotante de WhatsApp.

### Named Rules
**La Regla del Objeto Físico.** Una tarjeta de papel siempre tiene sombra (representa un objeto real apoyado en la pizarra); un botón de acción usa sombra sólida tipo troquel, no un blur difuso.

## Shapes

Radios pequeños y consistentes: `6px` en controles y tarjetas, `10px` en el mapa/carta, `999px` (pill) en badges de estado. Nada de esquinas muy redondeadas ni angularidad extrema - el mundo es de objetos de papel/madera, no de superficies de vidrio.

## Components

### Buttons
- **Shape:** esquina de `6px`, borde sólido 2px del mismo tono más oscuro que el fondo (efecto "sello troquelado").
- **Primary:** fondo Sello de Mercado, texto Tiza Blanca, sombra sólida de 3px que se comprime en `:active`.
- **Secondary (link):** subrayado ondulado (`text-decoration-style: wavy`) en vez de línea recta, para mantener la sensación de trazo a mano.

### Cards
- **Corner Style:** `6px`.
- **Background:** Papel de Menú.
- **Distintivo:** cada tarjeta lleva una "cinta de papel" (`::before`) rotada -3°, simulando que está pegada físicamente a la pizarra.
- **Shadow:** constante (`shadow-paper`), nunca solo en hover.

### Navigation
- **Style:** enlaces en Tiza Blanca al 75% de opacidad, 100% en hover. En mobile, panel desplegable en Pizarra Suave con el CTA de WhatsApp incluido al final.

### Floating WhatsApp
- Botón circular fijo esquina inferior derecha, aparece solo después de pasar el hero (`IntersectionObserver` sobre la sección `#top`). Mismo tratamiento de color que el CTA principal (Sello de Mercado).

## Do's and Don'ts

### Do:
- **Do** mantener la pizarra oscura como fondo de página en toda sección nueva; el papel solo entra como tarjeta.
- **Do** usar el reveal blur→foco (1.05s, `cubic-bezier(0.22,1,0.36,1)`) para títulos y bloques de contenido al entrar en viewport.
- **Do** reservar Permanent Marker para títulos/precios, nunca para párrafos largos.

### Don't:
- **Don't** usar fondo de página crema/papel a pantalla completa (cae en el cliché genérico de "IA cream background").
- **Don't** agregar kickers/eyebrows sobre encabezados.
- **Don't** simular fotografía real de platos/local: este es un negocio ficticio y el mundo se resuelve de forma ilustrada (tiza/papel), nunca con fotos de stock haciéndose pasar por el local real.
- **Don't** depender de librerías de scroll de terceros sin verificar que funcionan en el entorno real: se intentó Lenis para scroll suave y se descartó porque no inicializaba correctamente y rompía la navegación por anclas; el `scroll-behavior: smooth` nativo cubre la necesidad sin ese riesgo.
