import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The app's entry page is app.html. The built site goes to docs/ (committed), and the
// repo's root index.html just forwards to docs/, so GitHub Pages works whether it
// deploys from the main branch or from the GitHub Actions workflow.
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'dev-entry',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === '/' || req.url === '/index.html') req.url = '/app.html'
          next()
        })
      },
    },
  ],
  base: './',
  build: { outDir: 'docs', emptyOutDir: true, rollupOptions: { input: 'app.html' } },
})
