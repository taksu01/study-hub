import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/study-hub/creator-playbook/' : '/creator-playbook/',
  plugins: [react(), tailwindcss()],
  server: { host: true, port: 5179, strictPort: true },
}))
