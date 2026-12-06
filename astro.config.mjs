// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Configuración para GitHub Pages.
 *
 * El workflow `.github/workflows/deploy.yml` inyecta estas variables
 * automáticamente a partir del nombre de tu usuario y repositorio:
 *   - SITE_URL  → https://<tu-usuario>.github.io   (o tu dominio propio)
 *   - BASE_PATH → /<nombre-del-repositorio>        (o "/" si usas <usuario>.github.io o un dominio propio)
 *
 * En local no necesitas definirlas.
 */
const SITE_URL = process.env.SITE_URL || 'http://localhost:4321';
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Evita duplicar la portada (con y sin barra final)
      filter: (page) => page.endsWith('/'),
    }),
  ],
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
