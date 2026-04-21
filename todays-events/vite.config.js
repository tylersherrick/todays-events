import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/todays-events/',
  server: {
    proxy: {
      '/api': {
        target: 'https://today.zenquotes.io',
        changeOrigin: true,
        secure: true
      }
    }
  }
})