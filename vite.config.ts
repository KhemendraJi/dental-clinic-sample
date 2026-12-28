import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { clinic } from './src/data/clinic.ts';
import { robotsTxt, seoHead, sitemapXml } from './src/data/seo.ts';

/**
 * Injects every SEO tag from src/data/clinic.ts into index.html and emits
 * robots.txt + sitemap.xml for both dev and production builds.
 * A clinic swap therefore never needs a manual edit to index.html.
 */
function clinicSeo(): Plugin {
  return {
    name: 'clinic-seo',
    transformIndexHtml(html) {
      return html.replace('<!-- clinic:seo -->', seoHead(clinic));
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0];
        if (url === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(robotsTxt(clinic));
          return;
        }
        if (url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(sitemapXml(clinic));
          return;
        }
        next();
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt(clinic) });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml(clinic) });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), clinicSeo()],
  build: {
    target: 'es2022',
    cssCodeSplit: false,
  },
});
