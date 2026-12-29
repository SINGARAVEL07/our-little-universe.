import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base path so the site works cleanly on GitHub Pages subpaths
// (e.g. https://username.github.io/our-little-universe/) as well as custom domains.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
