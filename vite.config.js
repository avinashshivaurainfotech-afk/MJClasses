import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { SITE_URL, structuredData } from './src/config/site.js';

const robots = `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <changefreq>monthly</changefreq>
  </url>
</urlset>
`;

/** Fill in the site address in index.html, robots.txt and sitemap.xml from src/config/site.js. */
const siteConfig = () => ({
  name: 'mj-site-config',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html
        .replaceAll('{{SITE_URL}}', SITE_URL)
        .replace('{{STRUCTURED_DATA}}', () => JSON.stringify(structuredData)),
  },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
  },
});

export default defineConfig({
  plugins: [react(), siteConfig()],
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
