import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(() => {
  const backendTarget = `http://${process.env.VITE_REST_HOST || 'localhost:5000'}`

  return {
    plugins: [react()],
    server: {
      port: 8080,
      host: true,
      proxy: {
        '/ativos':    { target: backendTarget, changeOrigin: true },
        '/aportes':   { target: backendTarget, changeOrigin: true },
        '/moedas':    { target: backendTarget, changeOrigin: true },
        '/consolidado': { target: backendTarget, changeOrigin: true },
      },
    },
  }
})
