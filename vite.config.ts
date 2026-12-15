import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths: works at https://piotr162.github.io/HomeDropWebsite/ and on a custom domain.
  base: './',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  build: {
    // Two pages: the home page and the versions page (downloads/).
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        downloads: resolve(import.meta.dirname, 'downloads/index.html'),
      },
    },
  },
})
