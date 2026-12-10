# La Caleta Cevichería - Qué herramienta usar y cuándo

Este archivo documenta qué herramienta/skill instalada usar para cada tipo de tarea de desarrollo, para no dejarlo a criterio libre de futuras sesiones. Es sobre el **"cómo"** (con qué herramienta se construye cada cosa); el **"qué"** del proyecto (negocio, marca, sistema de diseño, decisiones) sigue viviendo en `PRODUCT.md`, `DESIGN.md` y `docs/decisions.md` - este archivo no los reemplaza ni los modifica.

El sitio es React + Vite + Framer Motion (proyecto fuente en `/web`), compilado a HTML/CSS/JS estático que se publica desde la raíz del repo - mismo enfoque que `farodev-site` (ver el "por qué" del cambio de stack en `docs/decisions.md` de ese repo y de este). La versión anterior sin build step queda archivada en `archive/index-v1.html`.

---

## Estilo visual, paleta, tipografía de una sección nueva

**Usar:** UI/UX Pro Max (plugin instalado).

Consultarlo antes de definir o ajustar el estilo visual, la paleta o la tipografía de una sección genuinamente nueva (que `DESIGN.md` todavía no cubre).

**No aplica** si el estilo ya está definido en `DESIGN.md` - la dirección "La Pizarra del Muelle" (fondo pizarra, tarjetas de papel/crema con cinta, tipografía de tiza) ya está aprobada y no se vuelve a decidir con esta herramienta; ahí solo se implementa.

---

## Animaciones (scroll, hover, transiciones, menús)

**Usar:** Framer Motion skill (`framer-motion-skills`, instalada).

Usarla siempre para cualquier animación: scroll-triggered (`whileInView`, ver `Reveal.jsx`), hover/tap de botones, menú móvil, parallax del polvo de tiza, dibujo del subrayado del hero, etc. Reutilizar los timings ya elegidos para este proyecto (blur→foco 1.05s `cubic-bezier(0.22, 1, 0.36, 1)`, ver `docs/decisions.md`) en vez de inventar uno nuevo cada vez.

**Nunca** animaciones CSS improvisadas escritas a mano para estos casos (`@keyframes`, `transition` a mano) - eso era necesario en la v1 sin build step, ya no en esta versión con React.

---

## Construir un componente de UI desde cero

**Usar:** 21st.dev / magic (MCP, comando `/ui`).

Consultarlo antes de construir un componente desde cero: heroes, forms, cards, navs. Después de obtenerlo, adaptarlo a los tokens de `DESIGN.md` (colores, tipografía, espaciado, radios) - no se usa tal cual sale de la herramienta (viene en Tailwind/shadcn, stack que este proyecto no usa).

---

## Estudiar la interacción real de un sitio de referencia

**Usar:** Playwright.

Usarlo para inspeccionar la interacción real (scroll, hovers, transiciones) de cualquier sitio de referencia que el usuario pase, **antes** de reproducir el patrón. Así se hizo con Pier88 Coast (ver `docs/decisions.md`, entrada "Estudio de interacción de referencias"): scroll-through programático con captura de video e inspección de CSS/JS en vivo, no solo screenshots estáticos.

No basta con mirar capturas estáticas de la referencia: hay que correr el scroll-through e inspeccionar CSS/JS en vivo para capturar el comportamiento real, no solo la composición visual.

Playwright también se usa para verificar cada cambio (navegación real, capturas en varios breakpoints, chequeo de errores de consola y requests fallidos) antes de dar cualquier ajuste por confirmado - no basta con leer el código y asumir que se ve bien.

---

## Regla explícita para referencias externas (flujo completo)

Cuando el usuario pasa un sitio de referencia para reproducir un patrón de interacción, el orden es siempre:

1. **Playwright** - estudiar la interacción real del sitio de referencia (scroll-through, inspección de CSS/JS en vivo).
2. **Framer Motion skill** - reproducir el patrón encontrado con la skill, nunca copiando el código ajeno tal cual.
3. **UI/UX Pro Max** (si hace falta redecidir algo visual) - filtrar el resultado para que encaje con la identidad de La Caleta ("La Pizarra del Muelle": pizarra, papel, tiza) en vez de quedarse con la marca/paleta original de la referencia.

Ningún paso se salta ni se invierte el orden.

---

## Rediseños completos o propuestas visuales alternativas

**Usar:** Hallmark (skill de diseño de `nutlope/hallmark`; el verbo `redesign` rehace el sistema y la composición, y `audit` solo reporta).

Se usó para la propuesta v2 (ver `docs/v2-hallmark.md`). Cómo se trabajó:

- Se clonó el repositorio y se corrió desde el clon, sin instalarlo en `~/.claude`. Antes se revisaron sus scripts; lo único con red es la generación de imágenes (Together API), que solo corre con `TOGETHER_API_KEY`.
- El linter (`sloplint.mjs --render`) necesita `puppeteer-core` y Chrome (variables `HALLMARK_PUPPETEER` y `CHROME_PATH`) y un servidor de desarrollo corriendo; con `--before` y `--kept` registra el estado previo y comprueba que el rediseño conserve enlaces, campos y encabezados.
- Un rediseño completo conserva contenido y cableado, pero cambia el sistema. Hallmark trata un `DESIGN.md` bloqueado como el sistema fijo; para la v2 se ignoró a propósito ese bloqueo, y está registrado en `docs/decisions.md`.
- Se hace siempre en rama aparte y no se recompila la raíz sin decidirlo: `master` se publica como GitHub Pages.

**No aplica** a ajustes pequeños de la v1: ahí se sigue el sistema de `DESIGN.md` con las herramientas de arriba.

**Nota sobre animación:** las reglas de Framer Motion de este archivo son de la v1. La v2 no usa reveals (Solstice es un tema quieto), y sus botones y hovers son CSS con `transform` y `opacity`.
