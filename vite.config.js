import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base = '/3d/' so assets resolve under GitHub Pages project URL (user.github.io/3d/)
export default defineConfig({
  base: '/3d/',
  plugins: [react()],
})
