import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        host: true, // Needed for Docker
        strictPort: true,
        port: 5173,
        watch: {
            usePolling: true // Needed for Windows/WSL to see changes
        }
    }
})