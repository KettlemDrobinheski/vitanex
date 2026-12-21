import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode, command }) => {
  const { VITE_API_URL: api } = loadEnv(mode, process.cwd(), 'VITE_API_URL')
  if (api) {
    const url = URL.canParse(api) ? new URL(api) : null
    const local = command === 'serve' && ['localhost', '127.0.0.1'].includes(url?.hostname)
    if (!url || (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) ||
        url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
      throw new Error('VITE_API_URL deve ser a origem HTTPS pública da API, sem credenciais, caminho ou parâmetros.')
    }
  }
  return {
    server: { proxy: { '/api': `http://127.0.0.1:${process.env.PORT || 3000}` } },
    plugins: [react(), tailwindcss()],
  }
})
