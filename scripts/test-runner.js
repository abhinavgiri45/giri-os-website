import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|css|html)$/.test(entry.name)) out.push(full);
  }
  return out;
}

console.log('\n======================================================');
console.log('   GIRI OS WEBSITE - SOURCE & ASSET VERIFICATION');
console.log('======================================================\n');

const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf-8'));
assert.strictEqual(pkg.license, 'GPL-3.0-or-later', 'package.json license must be GPL-3.0-or-later');
assert(!pkg.dependencies?.three, 'Unused three.js dependency must remain removed');
console.log('[PASS] package.json metadata & lean dependency graph');

const requiredAssets = [
  'public/og-image.png',
  'public/logo/giri-os-icon.png',
  'public/logo/giri-os-logo.svg',
  'public/screenshots/os/giri-space-desktop.webp',
  'public/screenshots/os/giri-space-overview.webp',
  'public/screenshots/os/giri-launcher.webp',
  'public/screenshots/os/giri-quick-settings.webp',
  'public/screenshots/os/giri-calendar.webp',
  'public/screenshots/os/giri-lock-screen.webp',
  'public/screenshots/os/giri-store.webp',
  'public/screenshots/os/giri-bridge.webp',
  'public/screenshots/os/giri-mobile.webp',
  'public/screenshots/os/giri-installer.webp',
  'public/screenshots/os/giri-desktop-windows.webp',
  'public/wallpapers/giri-os-default-dark.png',
  'public/wallpapers/giri-horizon.png',
  'public/wallpapers/giri-quantum.png',
  'public/_headers',
  'public/_redirects',
  'wrangler.toml',
];

for (const rel of requiredAssets) {
  assert(fs.existsSync(path.join(rootDir, rel)), `Missing required asset: ${rel}`);
}
console.log(`[PASS] All ${requiredAssets.length} core assets & Cloudflare config files verified`);

const requiredComponents = [
  'src/hooks/useTheme.tsx',
  'src/components/ThemeSwitcher.tsx',
  'src/components/SectionIndexRail.tsx',
  'src/components/motion/MotionPrimitives.tsx',
  'src/components/Navbar.tsx',
  'src/components/Footer.tsx',
  'src/components/PageHeader.tsx',
  'src/components/Reveal.tsx',
  'src/components/StatusBadge.tsx',
  'src/components/CodeBlock.tsx',
  'src/components/Modal.tsx',
  'src/components/sections/HeroSection.tsx',
  'src/components/sections/FlagshipBentoSection.tsx',
  'src/components/sections/ProductShowcaseSection.tsx',
  'src/components/sections/ApplicationsSection.tsx',
  'src/components/sections/DesktopExperienceSection.tsx',
  'src/components/sections/ArchitectureSection.tsx',
  'src/components/sections/DevelopmentSection.tsx',
  'src/components/sections/AboutSection.tsx',
];

for (const rel of requiredComponents) {
  assert(fs.existsSync(path.join(rootDir, rel)), `Missing component: ${rel}`);
}
console.log(`[PASS] All ${requiredComponents.length} architectural components present`);

const forbiddenPatterns = [
  { pattern: /Building Beyond Linux|Independent Kernel Initiative|custom Giri kernel/i, message: 'Unsupported independent kernel narrative' },
  { pattern: /security@girios\.org/i, message: 'Invalid security@girios.org email address' },
  { pattern: /a7f3c19/i, message: 'Fabricated commit hash a7f3c19' },
  { pattern: /ThreeHero|DesktopShowcase|BuildingBeyondLinux/i, message: 'Removed legacy component reference' },
  { pattern: /\b(?:violet|purple|indigo)-/i, message: 'Deprecated violet/purple/indigo utility token' },
];

const sourceFiles = [
  ...walk(path.join(rootDir, 'src')),
  path.join(rootDir, 'index.html'),
];

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf-8');
  for (const check of forbiddenPatterns) {
    assert(!check.pattern.test(content), `${check.message} found in ${path.relative(rootDir, file)}`);
  }
}
console.log('[PASS] Ground-truth content guardrails passed across all source files');
