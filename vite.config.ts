import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { pages } from './src/lib/pages.ts';
import { SITE_URL } from './src/lib/site.ts';

// Sitemap of every indexable page, built from the same page list the site uses,
// so a new page is listed automatically and noindex pages are excluded.
function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.values(pages)
    .filter(page => page.id !== 'not-found' && !('noindex' in page && page.noindex))
    .map(page => `  <url><loc>${SITE_URL}${page.path}</loc><lastmod>${today}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

function sitemap(): Plugin {
  return {
    name: 'sitemap',
    configureServer(server) {
      server.middlewares.use('/sitemap.xml', (_request, response) => {
        response.setHeader('Content-Type', 'application/xml; charset=utf-8');
        response.end(buildSitemap());
      });
    },
    generateBundle(options) {
      // Skip the server-side prerender bundle, which only builds HTML pages.
      if (options.dir?.includes('prerender')) return;
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap() });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), sitemap()],
});
