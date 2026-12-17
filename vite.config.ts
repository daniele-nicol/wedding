import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The deploy workflow overrides `base` with the GitHub Pages path.
export default defineConfig({
  base: '/wedding/',
  plugins: [react(), tailwindcss()],
})
