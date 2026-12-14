import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('\n[Responsive Test Suite]');

const css = fs.readFileSync(path.join(rootDir, 'src/styles/globals.css'), 'utf-8');
assert(css.includes('overflow-x: clip'), 'Root overflow-x: clip guard present');
assert(css.includes('prefers-reduced-motion: reduce'), 'prefers-reduced-motion media query present');
assert(css.includes(':focus-visible'), 'Global :focus-visible outline rule present');
assert(css.includes('min-h-[44px]'), 'Interactive buttons enforce >=44px minimum touch height');
console.log('[PASS] Base CSS overflow, focus, touch-target & reduced-motion safeguards');

const navbar = fs.readFileSync(path.join(rootDir, 'src/components/Navbar.tsx'), 'utf-8');
assert(navbar.includes('aria-expanded={mobileOpen}'), 'Navbar drawer toggle exposes aria-expanded');
assert(navbar.includes('aria-controls="mobile-nav-drawer"'), 'Navbar toggle links to drawer via aria-controls');
assert(navbar.includes('h-11 w-11'), 'Mobile menu toggle meets 44x44 touch target sizing');
console.log('[PASS] Navbar mobile drawer semantics & responsive ergonomics');

const showcase = fs.readFileSync(path.join(rootDir, 'src/components/sections/ProductShowcaseSection.tsx'), 'utf-8');
assert(showcase.includes('overflow-x-auto'), 'Product showcase tabs scroll horizontally instead of overflowing layout');
assert(showcase.includes('role="tablist"'), 'Product showcase tabs use accessible tablist semantics');
console.log('[PASS] Product showcase responsive tab rail');
