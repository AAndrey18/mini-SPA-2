import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      
      '/api': {
        target: 'https://dog.ceo', 
        changeOrigin: true, 
        secure: false, 
      }
    }
  }
})
