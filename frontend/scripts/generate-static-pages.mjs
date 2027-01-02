/**
 * Post-build SEO step. Runs after `vite build`.
 *
 * - Writes route-specific static HTML files (about.html, courses.html, ...)
 *   with the correct title, description, canonical, Open Graph/Twitter tags,
 *   schema.org JSON-LD and a <noscript> fallback for that route.
 * - Regenerates sitemap.xml and robots.txt from the shared SEO config so the
 *   canonical origin is always consistent.
 *
 * Vercel's `cleanUrls` setting in vercel.json serves /about from about.html.
 * A 404.html is also written so unknown paths get a real 404 status while
 * still booting the React app to render the NotFound page.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Match Vite's env loading so VITE_SITE_URL in .env* applies to the build too.
const env = loadEnv(process.env.NODE_ENV || 'production', root, '');
if (!process.env.VITE_SITE_URL && env.VITE_SITE_URL) {
  process.env.VITE_SITE_URL = env.VITE_SITE_URL;
}

const seo = await import('../src/config/seo.js');

const distDir = path.join(root, 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  throw new Error('dist/index.html not found — run vite build first.');
}

const template = fs.readFileSync(indexPath, 'utf8');
const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const FALLBACK_BLOCK = /<noscript id="seo-fallback">[\s\S]*?<\/noscript>/;

if (!SEO_BLOCK.test(template)) {
  throw new Error('index.html is missing the <!-- seo:start --> ... <!-- seo:end --> block.');
}
if (!FALLBACK_BLOCK.test(template)) {
  throw new Error('index.html is missing <noscript id="seo-fallback">.');
}

const routes = Object.keys(seo.PAGE_SEO);

for (const route of routes) {
  const head = `<!-- seo:start -->\n    ${seo.buildHeadHtml(route)}\n    <!-- seo:end -->`;
  const fallback = `<noscript id="seo-fallback">${seo.buildFallbackHtml(route)}</noscript>`;
  const html = template.replace(SEO_BLOCK, head).replace(FALLBACK_BLOCK, fallback);

  if (route === '/') {
    fs.writeFileSync(indexPath, html);
  } else {
    const file = path.join(distDir, `${route.replace(/^\//, '')}.html`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  }
}

// 404.html - served by Vercel with a real HTTP 404 status for unknown paths,
// while still loading the React app so its NotFound route renders client-side.
const notFoundHead = `<!-- seo:start -->\n    ${seo.buildHeadHtml('/404')}\n    <!-- seo:end -->`;
const notFoundFallback = `<noscript id="seo-fallback">${seo.buildFallbackHtml('/404')}</noscript>`;
fs.writeFileSync(
  path.join(distDir, '404.html'),
  template.replace(SEO_BLOCK, notFoundHead).replace(FALLBACK_BLOCK, notFoundFallback)
);

// sitemap.xml — all indexable routes on the canonical origin.
const lastmod = new Date().toISOString().slice(0, 10);
const urlEntries = routes
  .map((route) => {
    const entry = seo.PAGE_SEO[route];
    return [
      '  <url>',
      `<loc>${seo.absoluteUrl(route)}</loc>`,
      `<lastmod>${lastmod}</lastmod>`,
      `<changefreq>${entry.changeFrequency || 'monthly'}</changefreq>`,
      `<priority>${entry.priority || '0.5'}</priority>`,
      '</url>',
    ].join('');
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);

// robots.txt — absolute Sitemap URL (required by the sitemap protocol).
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${seo.SITE_URL}/sitemap.xml\n`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robots);

console.log(
  `SEO: generated ${routes.length} static route pages, 404.html, sitemap.xml and robots.txt for ${seo.SITE_URL}`
);
