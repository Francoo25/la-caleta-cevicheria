# Decisiones técnicas

Registro de decisiones puntuales tomadas durante el desarrollo. El "qué" vive en `PRODUCT.md` y `DESIGN.md`; este archivo es el "por qué" de las decisiones que no eran obvias.

---

## 2026-09-16 - Negocio ficticio para portafolio, no cliente real

**Decisión:** "La Caleta Cevichería" es un negocio inventado (nombre, carta, precios, dirección, horario, número de WhatsApp) creado específicamente para el portafolio de FaroDev.

**Por qué:** el brief de FaroDev (`docs/brief.md` del proyecto `farodev-site`) pedía un "negocio local de ejemplo" para el portafolio; no existía un cliente real que lo necesitara. El número de WhatsApp es un placeholder (no corresponde a una persona real) y la dirección usa solo referencia de cuadra, no un número exacto, para no aparentar ser un local real existente.

---

## 2026-09-16 - Dirección visual elegida por sorteo, luego cambiada por el usuario

**Decisión:** se generaron 7 sistemas visuales del mundo cultural de una cevichería peruana (pizarra de precios, boleto de mercado, lona pintada, mayólica, red de pesca, sello de tecnopor, letrero de neón). El sorteo de dirección de Impeccable asignó el letrero de neón; el usuario eligió en su lugar la pizarra de precios pintada a mano (su favorita personal, primera en la lista de resonancia).

**Por qué:** el proceso de Impeccable permite al usuario tomar su propio candidato en vez del asignado por el sorteo; el sorteo existe para evitar que el modelo elija siempre lo más obvio, no para quitarle la decisión final al usuario.

---

## 2026-09-16 - Toda la página vive sobre la pizarra, el papel solo en tarjetas

**Decisión:** el fondo de `<body>` es el color de pizarra oscura en todas las secciones. El papel/crema aparece únicamente como tarjetas puntuales (la carta, el mapa), con una "cinta" que las pega a la pizarra.

**Por qué:** la primera versión usaba fondo de papel/crema para el body y secciones alternas. El detector de diseño marcó ese fondo como el cliché genérico "cream/beige page background" que domina las interfaces generadas por IA. En vez de solo cambiar el color, se rediseñó la estructura completa para que el papel fuera un objeto sobre la pizarra (más fiel además a la metáfora "pizarra de mercado" del contrato de dirección).

---

## 2026-09-16 - Bug de contraste: H2 de contacto invisible

**Decisión:** se eliminó la regla `.section h2, .section h3 { color: ink }` y se dejó que los encabezados hereden blanco-tiza por defecto, con una excepción explícita `.paper-card h2/h3` para cuando sí están sobre papel.

**Por qué:** esa regla aplicaba también a la sección de contacto (fondo oscuro, pero con clase `.section`), dejando el título en tinta oscura sobre fondo oscuro (1.1:1 de contraste, detectado por el hook de diseño). El fix estructural (default claro + excepción por contexto de papel) es más robusto que parchear un caso puntual.

---

## 2026-09-16 - Ícono de WhatsApp reemplazado por uno más nítido

**Decisión:** se cambió el path SVG del ícono de WhatsApp por la versión de Simple Icons (círculo + auricular clásico).

**Por qué:** el usuario reportó que el ícono original se veía borroso/ilegible a 16-20px (el tamaño real de uso en los botones). El nuevo path está optimizado para tamaños pequeños.

---

## 2026-09-16 - Estudio de interacción de referencias (Pier88, Cevitxef, etc.)

**Decisión:** ante 5 URLs de referencia pasadas por el usuario, en vez de solo tomar screenshots estáticos, se hizo scroll-through programático (Playwright) con captura de video y se inspeccionó el CSS/JS en vivo de Pier88 Coast para extraer sus patrones reales de animación (no su código ni sus assets).

**Por qué:** el usuario aclaró explícitamente que el objetivo de pasar referencias es estudiar la interacción del usuario con esas webs (scroll, animaciones, timing), no solo la composición visual estática. Ver memoria `feedback_reference_urls_workflow` para el flujo estándar adoptado.

**Hallazgos aplicados:**
- Reveal de contenido en blur→foco (1.05s, `cubic-bezier(0.22,1,0.36,1)`) reemplazando el fade+translateY simple anterior.
- Deriva ambiental lenta del polvo de tiza (22s), independiente del scroll.
- Frase en arco sobre el título del hero (SVG `textPath`), inspirada en la composición de Pier88.
- Tipografía display mucho más grande (hasta el tope de 6rem del piso de calidad) y hero a mayor ancho (`max-width: 1300px`).

**Descartado:** Lenis (scroll suave con inercia). Se integró y probó a fondo (incluyendo llamadas directas a su API `scrollTo`), pero nunca llegó a mover el scroll en este entorno y además rompía la navegación por anclas del menú (`#carta`, `#ubicacion`, etc.). Se retiró y se mantuvo `scroll-behavior: smooth` nativo, verificado con scroll real (no solo capturas) para confirmar que la navegación y el reveal funcionan correctamente.

---

## 2026-09-16 - Reveal-on-scroll no se activaba (bug de integración)

**Decisión:** se agregaron los atributos `data-reveal` a los bloques de contenido de cada sección (`section-head`, `menu-board`, columnas de ubicación, `contact-inner`).

**Por qué:** el sistema de reveal (`main.js` + CSS `[data-reveal]`) estaba completo, pero ningún elemento del HTML tenía el atributo `data-reveal`, así que el observer nunca encontraba nada que animar. Detectado al verificar el nuevo reveal blur→foco con scroll real.

---

## 2026-09-18 - Reconstrucción con React + Vite + Framer Motion, siguiendo el mismo cambio en farodev-site

**Decisión:** se reconstruyó el sitio completo en un proyecto Vite + React en `/web` (con `framer-motion`), que compila directamente a la raíz del repo (`vite.config.js`: `build.outDir: ".."`, `build.assetsDir: "bundle"`, `base: "/la-caleta-cevicheria/"`, `emptyOutDir: false` a propósito - la raíz tiene archivos del repo que el build nunca debe borrar). El `index.html`/`css/`/`js/` originales (HTML/CSS/JS plano, sin build step) quedan archivados en `archive/index-v1.html` (self-contained, con su propia copia de `css/`/`js/`).

**Por qué:** el usuario pidió explícitamente reconstruir este proyecto con React igual que se hizo en `farodev-site` (ver el "por qué" original de ese cambio en `docs/decisions.md` de ese repo, 2026-09-17: `TOOLS.md` exige Framer Motion y 21st.dev/magic para animaciones y componentes de UI, pero ambas herramientas son de React). El contenido, copy, carta y la dirección visual "La Pizarra del Muelle" no cambian - solo el mecanismo con el que se construyen y animan.

**Cómo aplica:** `web/src/components/*` usa `motion.*` de `framer-motion` para toda la animación - reveal-on-scroll vía `whileInView` (mismo timing blur→foco de 1.05s `cubic-bezier(0.22, 1, 0.36, 1)` ya elegido para este proyecto, ver la entrada de "Estudio de interacción de referencias" arriba), parallax del polvo de tiza, dibujo del subrayado del hero, hover/tap de botones, menú móvil con `AnimatePresence` - ninguna animación CSS a mano, como pide `TOOLS.md`. Los tokens de `DESIGN.md` se reutilizan tal cual copiando `css/tokens.css` a `web/src/styles/tokens.css`, sin redecidir paleta ni tipografía.

A diferencia de `farodev-site` (que primero publicó con `base: "/"` y tuvo que corregir después el bug de pantalla en blanco en GitHub Pages), este proyecto fijó `base: "/la-caleta-cevicheria/"` desde el primer build, evitando ese mismo bug desde el inicio - el nombre del repo (`la-caleta-cevicheria`) es distinto al de la carpeta local (`negocio-local-demo`), así que hay que confirmar el nombre real del repo publicado (`git remote -v`) antes de fijar `base`, no asumirlo del nombre de la carpeta.

**Bug encontrado y corregido antes de confirmar el cambio:** el CTA "Pedir por WhatsApp" del header aparecía también en la vista mobile, superpuesto al botón de abrir/cerrar el menú - mismo bug ya documentado en `farodev-site`: un empate de especificidad entre `.btn` (global) y `.headerCta` (CSS module, `display: none` en mobile) se resolvía a favor de quien se inyectaba último en el bundle final, y `main.jsx` importaba `App.jsx` (que arrastra el CSS de los componentes) antes que `global.css`. Se corrigió invirtiendo el orden de imports en `main.jsx` (estilos globales antes que `App`), verificado con Playwright (antes: el CTA visible con `display: flex` en mobile; después: oculto correctamente, `display: none`).
