import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// React only runs the sites carousel (src/islands); the rest of the page stays plain TypeScript.
export default defineConfig({
  plugins: [react()],
})
