import { defineConfig } from 'vite'
<<<<<<< HEAD
=======
import tailwindcss from '@tailwindcss/vite'
>>>>>>> f66badc1a169768054cfcc02a16fe503747358db
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
<<<<<<< HEAD
  plugins: [react()],
=======
  plugins: [react(),tailwindcss(),]

>>>>>>> f66badc1a169768054cfcc02a16fe503747358db
})
