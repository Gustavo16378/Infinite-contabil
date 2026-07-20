import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Build estático para Cloudflare Pages: saída em /dist.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    target: 'es2020',
  },
});
