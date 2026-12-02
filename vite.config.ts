import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base matches the GitHub Pages path: https://thutuat7-dev.github.io/hanh-trinh-brandstorm/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/hanh-trinh-brandstorm/' : '/',
  server: { port: 5183 },
}))
