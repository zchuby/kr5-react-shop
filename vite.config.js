import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base — путь GitHub Pages (деплой в подкаталог /kr5-react-shop/)
export default defineConfig({
  base: '/kr5-react-shop/',
  plugins: [react()],
})
