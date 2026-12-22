import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const path = id.replace(/\\/g, '/');
          if (path.includes('node_modules/react-dom') || path.includes('node_modules/react/')) {
            return 'react-vendor';
          }
          if (path.includes('node_modules/react-router')) {
            return 'router';
          }
          if (path.includes('node_modules/lucide-react')) {
            return 'icons';
          }
        },
      },
    },
  },
})
