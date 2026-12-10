
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],

  preview: {
    host: '0.0.0.0',
    allowedHosts: ['blog-frontend-2-uvr8.onrender.com'],
  },
})
