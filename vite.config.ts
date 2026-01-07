import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/tic-tack/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
