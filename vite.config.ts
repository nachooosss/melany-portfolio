import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { metaEnHtml, rutas } from './src/seo'

/**
 * Tras el build genera dist/proyectos/<slug>.html con el título, descripción,
 * canonical e imagen social de cada proyecto. Vercel (cleanUrls) sirve
 * /proyectos/<slug> desde ese archivo; la app React toma el control igual.
 */
function htmlPorProyecto(): Plugin {
  let outDir = 'dist'
  return {
    name: 'html-por-proyecto',
    apply: 'build',
    configResolved(c) {
      outDir = resolve(c.root, c.build.outDir)
    },
    closeBundle() {
      const base = readFileSync(resolve(outDir, 'index.html'), 'utf-8')
      mkdirSync(resolve(outDir, 'proyectos'), { recursive: true })
      for (const { slug, meta } of rutas()) {
        writeFileSync(resolve(outDir, 'proyectos', `${slug}.html`), metaEnHtml(base, meta))
      }
      // Los originales sin optimizar (public/proyectos/new) nunca se publican
      rmSync(resolve(outDir, 'proyectos', 'new'), { recursive: true, force: true })
    },
  }
}

export default defineConfig({
  plugins: [react(), htmlPorProyecto()],
  server: {
    // Escuchar en todas las interfaces para poder abrir la web desde la red
    // local (p. ej. http://192.168.40.3:5173 desde el celular).
    host: true,
    port: 5173,
  },
  preview: {
    // Permite compartir el build con un túnel temporal de Cloudflare
    // (https://*.trycloudflare.com) para revisiones sin cuenta de Vercel.
    allowedHosts: ['.trycloudflare.com'],
  },
  optimizeDeps: {
    // Force pre-bundling para evitar corrupción de cache de Vite
    // (los subpaths /react de Vercel a veces confunden al optimizador lazy)
    include: ['@vercel/analytics/react'],
  },
})
