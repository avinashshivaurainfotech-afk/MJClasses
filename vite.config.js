import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    // main.jsx waits for the saved language before the first render.
    target: 'es2022',
    rollupOptions: {
      output: {
        // Libraries change rarely, so browsers can keep them cached between site updates.
        manualChunks: { react: ['react', 'react-dom', 'react-dom/client'], motion: ['framer-motion'] },
      },
    },
  },
});
