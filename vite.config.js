import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// dev → base '/', production build → '/3d/' (for GitHub Pages project URL)
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/3d/' : '/',
  plugins: [react()],
}))
