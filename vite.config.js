import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Si tu déploies sur GitHub Pages dans un sous-dossier, décommente la ligne suivante
  // et remplace 'iron-app' par le nom de ton repo GitHub
  // base: '/iron-app/',
})
