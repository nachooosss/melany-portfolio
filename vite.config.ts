import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Escuchar en todas las interfaces para poder abrir la web desde la red
    // local (p. ej. http://192.168.40.3:5173 desde el celular).
    host: true,
    port: 5173,
  },
  optimizeDeps: {
    // Force pre-bundling para evitar corrupción de cache de Vite
    // (los subpaths /react de Vercel a veces confunden al optimizador lazy)
    include: ['@vercel/analytics/react'],
  },
})
