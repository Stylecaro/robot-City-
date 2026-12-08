import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En el sandbox de Base44 el host público cambia en cada recreación: se
// permite el subdominio del sandbox solo cuando la vista previa está activa.
const previewHosts =
  process.env.BASE44_PREVIEW_MODE === '1' && process.env.BASE44_SANDBOX_HOST_DOMAIN
    ? [`.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`]
    : undefined

// Los destinos del proxy se pueden apuntar al contenedor del backend.
const apiTarget = process.env.VITE_API_PROXY || 'http://localhost:8000'
const aiTarget = process.env.VITE_AI_PROXY || 'http://localhost:8001'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    open: process.env.BASE44_PREVIEW_MODE !== '1',
    allowedHosts: previewHosts,
    proxy: {
      '/api': {
        target: apiTarget,
        changeOrigin: true
      },
      '/health': {
        target: apiTarget,
        changeOrigin: true
      },
      '/socket.io': {
        target: apiTarget,
        changeOrigin: true,
        ws: true
      },
      '/ai-api': {
        target: aiTarget,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/ai-api/, '')
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
