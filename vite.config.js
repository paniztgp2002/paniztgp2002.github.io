import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the site works both at username.github.io and username.github.io/repo-name.
export default defineConfig({
  plugins: [react()],
  base: './',
})
