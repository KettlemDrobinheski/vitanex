import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  server: { proxy: { '/api': `http://127.0.0.1:${process.env.PORT || 3000}` } },
  plugins: [react(), tailwindcss()],
})
