import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pages } from './src/config/pages.js';
import { SITE_URL, structuredData } from './src/config/site.js';

const escapeHtml = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const pageUrl = (path) => SITE_URL + path;

const fillPage = (html, { path, title, description }) =>
  html
    .replaceAll('{{PAGE_TITLE}}', escapeHtml(title))
    .replaceAll('{{PAGE_DESCRIPTION}}', escapeHtml(description))
    .replaceAll('{{PAGE_URL}}', pageUrl(path));

const robots = `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`;
const buildDate = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path }) => `  <url><loc>${pageUrl(path)}</loc><lastmod>${buildDate}</lastmod></url>`).join('\n')}
</urlset>
`;

/**
 * Fills index.html from src/config, and builds one HTML file per page. WhatsApp and search
 * engines read that file without running the app, so each page needs its own title and address.
 */
const sitePages = () => {
  let isBuild = false;
  return {
    name: 'mj-site-pages',
    enforce: 'post',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => {
        const filled = html
          .replaceAll('{{SITE_URL}}', SITE_URL)
          .replace('{{STRUCTURED_DATA}}', () => JSON.stringify(structuredData));
        return isBuild ? filled : fillPage(filled, pages[0]);
      },
    },
    generateBundle(_, bundle) {
      const template = bundle['index.html'].source;
      pages.forEach((page) => {
        const source = fillPage(template, page);
        if (page.path === '/') bundle['index.html'].source = source;
        else this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}/index.html`, source });
      });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
};

export default defineConfig({
  plugins: [react(), sitePages()],
  build: {
    // main.jsx waits for the saved language before the first render.
    target: 'es2022',
    rollupOptions: {
      output: {
        // Libraries change rarely, so browsers can keep them cached between site updates.
        manualChunks: {
          react: ['react', 'react-dom', 'react-dom/client', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
