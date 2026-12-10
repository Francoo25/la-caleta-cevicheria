import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// El repo se sirve como GitHub Pages de proyecto, en
// https://francoo25.github.io/la-caleta-cevicheria/ (no dominio raíz ni
// custom domain), así que base debe incluir el nombre del repo o las rutas
// absolutas a /bundle y /assets resuelven contra la raíz del dominio y
// quedan en 404 (pantalla en blanco) - ver el mismo bug ya corregido en
// farodev-site (docs/decisions.md de ese repo, 2026-09-18).
// El build se emite directamente en la raíz del repo (index.html +
// /bundle). emptyOutDir queda en false a propósito - la raíz tiene otros
// archivos del repo (PRODUCT.md, docs/, .git, etc.) que este build nunca
// debe borrar, solo sobrescribir index.html y /bundle.
// assetsDir usa "bundle" para no chocar con /assets (si el proyecto suma
// imágenes reales más adelante).
// Modo "v2": la propuesta de Hallmark se compila en la subcarpeta /v2/ del
// repo y se sirve en .../la-caleta-cevicheria/v2/, sin tocar el index.html ni
// /bundle de la raiz (la v1). Uso: npm run build:v2
export default defineConfig(({ mode }) => {
  const v2 = mode === 'v2'
  return {
    plugins: [react()],
    base: v2 ? '/la-caleta-cevicheria/v2/' : '/la-caleta-cevicheria/',
    build: {
      outDir: v2 ? '../v2' : '..',
      assetsDir: 'bundle',
      emptyOutDir: v2,
    },
  }
})
