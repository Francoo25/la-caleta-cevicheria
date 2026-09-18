# Archivo de versiones anteriores

Esta carpeta guarda snapshots históricos del sitio de La Caleta Cevichería. **No es contenido activo** y no se enlaza desde el sitio en vivo ni desde GitHub Pages.

## Contenido

- `index-v1.html` - versión original del sitio (HTML/CSS/JS plano, sin build step), archivada el 2026-09-18 antes de reconstruirlo con React + Vite + Framer Motion (ver `TOOLS.md` y `docs/decisions.md`), siguiendo el mismo proceso ya hecho en `farodev-site`.
- `css/tokens.css`, `css/styles.css`, `js/main.js` - copia autocontenida de los estilos y el script que usaba `index-v1.html`, para que este snapshot siga funcionando igual aunque `css/` o `js/` de la raíz cambien o se eliminen más adelante.

## Cómo abrir el snapshot

Sirve el repo desde la raíz (por ejemplo `python -m http.server 8000`) y abre `http://localhost:8000/archive/index-v1.html`.
