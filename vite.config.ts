import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  base: '/preset-sites/jack-3d-creator/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      // Stub the shared preset-site-routing module for standalone development
      '_shared/preset-site-routing': path.resolve(
        __dirname,
        'src/_shared/preset-site-routing.ts'
      ),
    },
  },
});
