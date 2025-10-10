import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Basic configuration options
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:8080' // Proxy API requests
    }
  },
  build: {
    outDir: 'dist', // Output directory for production build
    minify: 'esbuild' // CSS minification engine
  },
  // Add plugins here
  plugins: [
    react(),
    tailwindcss()
  ]
});