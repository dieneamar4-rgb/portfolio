import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Le chunk three.js (~240 kB gzip) est chargé en lazy après le premier rendu : avertissement inutile.
    chunkSizeWarningLimit: 1000,
  },
})
