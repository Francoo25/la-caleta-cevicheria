# La Caleta Cevichería

Sitio de ejemplo (negocio ficticio) construido para el portafolio de [FaroDev](https://francoo25.github.io/farodev-site/). Demuestra el paquete Estándar de FaroDev: varias secciones, SEO básico, integración con redes.

## Correrlo

Sitio estático, sin build step:

```
python -m http.server 8000
```

y abrir `http://localhost:8000`.

## Estructura

```
negocio-local-demo/
├── index.html
├── css/
│   ├── tokens.css     → variables de color, tipografía y espaciado
│   └── styles.css
├── js/
│   └── main.js         → menú móvil, indicador de horario, reveal-on-scroll, botón flotante
├── PRODUCT.md            → contexto de producto (negocio ficticio, propósito de portafolio)
├── DESIGN.md              → sistema de diseño ("La Pizarra del Muelle")
├── .impeccable/
│   └── surfaces/index-html.md  → contrato de dirección visual
└── docs/
    ├── decisions.md        → por qué se tomó cada decisión técnica no obvia
    └── changelog.md        → qué cambió, por fecha
```

## Fuente de verdad

- **Contexto de producto:** [`PRODUCT.md`](PRODUCT.md)
- **Sistema visual:** [`DESIGN.md`](DESIGN.md)
- **Decisiones técnicas:** [`docs/decisions.md`](docs/decisions.md)
