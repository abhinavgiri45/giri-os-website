import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

console.log('\n======================================================');
console.log('   GIRI OS - PRODUCTION DIST VERIFICATION');
console.log('======================================================\n');

assert(fs.existsSync(distDir), 'dist directory exists');
assert(fs.existsSync(path.join(distDir, 'index.html')), 'dist/index.html exists');
assert(fs.existsSync(path.join(distDir, '_headers')), 'dist/_headers copied for Cloudflare Pages');
assert(fs.existsSync(path.join(distDir, '_redirects')), 'dist/_redirects copied for Cloudflare Pages');
for (const asset of [
  'images/evidence/giri-space-live-uefi.png',
  'images/evidence/giri-files-live-bios.png',
  'images/evidence/calamares-live-bios-welcome.png',
  'images/evidence/giri-glasskit-xvfb-validation.png',
]) {
  assert(fs.existsSync(path.join(distDir, asset)), `Missing evidence asset in dist: ${asset}`);
}

const preRenderedPaths = [
  'features',
  'features/application-ecosystem',
  'products/giri-store',
  'products/giri-bridge',
  'products/giri-mobile',
  'editions',
  'gallery',
  'downloads',
  'docs',
  'developers',
  'roadmap',
  'changelog',
  'status',
  'security',
  'about',
  'desktop',
  'technology',
  'installation',
  'faq',
];

for (const route of preRenderedPaths) {
  const htmlPath = path.join(distDir, route, 'index.html');
  assert(fs.existsSync(htmlPath), `Missing pre-rendered route: ${route}/index.html`);
  const content = fs.readFileSync(htmlPath, 'utf-8');
  assert(content.includes(`https://giri-os.pages.dev/${route}`), `Missing canonical URL in ${route}/index.html`);
}
console.log(`[PASS] Verified ${preRenderedPaths.length} pre-rendered static route HTML files`);

const assetsDir = path.join(distDir, 'assets');
const assetFiles = fs.readdirSync(assetsDir);
let totalJs = 0;
let totalCss = 0;

for (const file of assetFiles) {
  const size = fs.statSync(path.join(assetsDir, file)).size;
  if (file.endsWith('.js')) {
    assert(!file.startsWith('three-'), `three.js bundle must not exist in dist/assets/: ${file}`);
    totalJs += size;
  } else if (file.endsWith('.css')) {
    totalCss += size;
  }
}

console.log(`[INFO] Total JS Bundle Size: ${(totalJs / 1024).toFixed(1)} KB`);
console.log(`[INFO] Total CSS Bundle Size: ${(totalCss / 1024).toFixed(1)} KB`);
assert(totalJs < 550 * 1024, `JS bundle exceeded budget: ${(totalJs / 1024).toFixed(1)} KB`);
assert(totalCss < 100 * 1024, `CSS bundle exceeded budget: ${(totalCss / 1024).toFixed(1)} KB`);
console.log('[PASS] Bundle sizes well below performance budgets');
