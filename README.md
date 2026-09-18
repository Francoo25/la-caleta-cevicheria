# La Caleta Cevichería

Sitio de ejemplo (negocio ficticio) construido para el portafolio de [FaroDev](https://francoo25.github.io/farodev-site/). Demuestra el paquete Estándar de FaroDev: varias secciones, SEO básico, integración con redes.

## Correrlo

React + Vite + Framer Motion (proyecto fuente en `/web`), compilado a HTML/CSS/JS estático que se publica desde la raíz del repo como GitHub Pages de proyecto (`https://francoo25.github.io/la-caleta-cevicheria/`).

Correr el sitio ya compilado localmente (debe respetar el `base` de Vite, `http.server` en la raíz sirve las rutas mal):
```
cd ..
npx serve -l 4173 .
# abrir http://localhost:4173/la-caleta-cevicheria/
```

Para modificar el sitio con recarga en vivo:
```
cd web
npm install
npm run dev    # abre en http://localhost:5173/la-caleta-cevicheria/ (respeta el base)
```

Para recompilar y publicar los cambios:
```
cd web
npm run build    # sobrescribe index.html y /bundle en la raíz
```

## Estructura

```
negocio-local-demo/
├── index.html             → sitio publicado (generado, no editar a mano)
├── bundle/                 → JS/CSS compilados (generado, no editar a mano)
├── web/                     → proyecto fuente: React + Vite + Framer Motion
│   └── src/
│       ├── components/        → secciones del sitio (Header, Hero, Menu, Location, Contact, Footer)
│       ├── styles/             → tokens.css (copia de DESIGN.md) + global.css
│       └── data/content.js     → carta, WhatsApp y horario de atención
├── archive/                → snapshot autocontenido de la versión anterior (HTML/CSS/JS plano, histórico)
├── PRODUCT.md            → contexto de producto (negocio ficticio, propósito de portafolio)
├── DESIGN.md              → sistema de diseño ("La Pizarra del Muelle")
├── TOOLS.md                → qué herramienta/skill usar para cada tipo de tarea de desarrollo
├── .impeccable/
│   └── surfaces/index-html.md  → contrato de dirección visual
└── docs/
    ├── decisions.md        → por qué se tomó cada decisión técnica no obvia
    └── changelog.md        → qué cambió, por fecha
```

## Fuente de verdad

- **Contexto de producto:** [`PRODUCT.md`](PRODUCT.md)
- **Sistema visual:** [`DESIGN.md`](DESIGN.md)
- **Qué herramienta usar y cuándo:** [`TOOLS.md`](TOOLS.md)
- **Decisiones técnicas:** [`docs/decisions.md`](docs/decisions.md)
