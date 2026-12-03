// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { noindexPfade } from './src/data/site.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://peakvitality.de',
  // Alle alten WordPress-URLs enden mit Slash
  trailingSlash: 'always',
  // Seiten werden statisch vorgerendert. Nur Formular-Endpoints laufen
  // später als Vercel Function (dort `export const prerender = false`).
  output: 'static',
  adapter: vercel(),
  integrations: [
    sitemap({
      // noindex-Seiten (Funnel, Danke) nicht in die Sitemap
      filter: (seite) => !noindexPfade.includes(new URL(seite).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
