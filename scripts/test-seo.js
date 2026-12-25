import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('\n[SEO Metadata & Structured Data Check]');

const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf-8');
assert(indexHtml.includes('https://giri-os.pages.dev/'), 'Canonical domain points to https://giri-os.pages.dev/');
assert(indexHtml.includes('https://giri-os.pages.dev/images/evidence/giri-space-live-uefi.png'), 'Open Graph image uses the genuine live-session capture');
assert(indexHtml.includes('application/ld+json'), 'JSON-LD structured data present in index.html');
assert(indexHtml.includes('Abhinav Giri'), 'Person schema attribution present');
assert(indexHtml.includes('GPL-3.0-or-later') || indexHtml.includes('gpl-3.0'), 'Accurate GPL-3.0 licensing present');
assert(indexHtml.includes('GIRI_SSR_FALLBACK_START'), 'SSR fallback anchors present for pre-rendering');
console.log('[PASS] index.html metadata, OG image, and structured data verified');

const sitemap = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf-8');
const seoTs = fs.readFileSync(path.join(rootDir, 'src/utils/seo.ts'), 'utf-8');

const expectedRoutes = [
  '/',
  '/features',
  '/features/application-ecosystem',
  '/products/giri-store',
  '/products/giri-bridge',
  '/products/giri-mobile',
  '/editions',
  '/gallery',
  '/downloads',
  '/docs',
  '/developers',
  '/roadmap',
  '/changelog',
  '/status',
  '/security',
  '/about',
  '/desktop',
  '/technology',
  '/installation',
  '/faq',
];

for (const route of expectedRoutes) {
  assert(sitemap.includes(`https://giri-os.pages.dev${route}<`), `sitemap.xml missing route: ${route}`);
  assert(seoTs.includes(`'${route}'`), `seo.ts missing route config: ${route}`);
}

const sitemapImages = [...sitemap.matchAll(/<image:loc>https:\/\/giri-os\.pages\.dev\/([^<]+)<\/image:loc>/g)].map((m) => m[1]);
for (const imgRel of sitemapImages) {
  assert(fs.existsSync(path.join(rootDir, 'public', imgRel)), `sitemap.xml references missing public asset: ${imgRel}`);
}
console.log(`[PASS] sitemap.xml covers all ${expectedRoutes.length} routes and ${sitemapImages.length} verified image assets`);

const robots = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf-8');
assert(robots.includes('https://giri-os.pages.dev/sitemap.xml'), 'robots.txt points to official sitemap');
assert(!robots.includes('girios.org'), 'robots.txt contains no legacy girios.org domain references');
assert(seoTs.includes('noindex, nofollow'), 'seo.ts sets noindex, nofollow on 404 routes');
console.log('[PASS] robots.txt and 404 noindex safeguard verified');
