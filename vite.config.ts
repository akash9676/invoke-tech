import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    modulePreload: {
      polyfill: false,
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          if (!normalized.includes('node_modules')) return undefined;
          if (normalized.includes('/lucide-react/')) return 'icons';
          if (
            normalized.includes('/react-dom/') ||
            normalized.includes('/react/') ||
            normalized.includes('/scheduler/')
          ) {
            return 'react';
          }
          // Deliberately omit motion so src/lib/motionFeatures.ts splits into its own async chunk
          return undefined;
        },
      },
    },
  },
});
