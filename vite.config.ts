import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Sitio multipágina: cada página tiene su propio HTML (con su SEO) y su propia entrada.
 *   /         → index.html        (Home)
 *   /admin/   → admin/index.html  (HelpScan Admin)
 *   /salud/   → salud/index.html  (HelpScan Salud)
 */
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
        health: resolve(__dirname, 'salud/index.html'),
      },
    },
  },
  server: {
    port: 3001,
    strictPort: true,
  },
  preview: {
    port: 3001,
    strictPort: true,
  },
});
