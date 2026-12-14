# Giri OS Website — Test Results

**Verification Executed:** After final edits (`src/utils/seo.ts`, `scripts/test-seo.js`)  
**Raw Browser Log:** [`e2e_audit_report.json`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/e2e_audit_report.json)

---

## 1. Build & Automated Static Verification Suites

| Suite | Command | Outcome | Key Verified Assertions |
|---|---|---|---|
| **TypeScript & Vite Production Build + Pre-Render** | `npm.cmd run build` | **PASS (Exit 0)** | Zero `tsc` errors; `2184` modules transformed in `20.17s`; `15` static routes pre-rendered cleanly into `dist/`. |
| **Source & Content Guardrails** | `node scripts/test-runner.js` | **PASS (Exit 0)** | `package.json` `GPL-3.0-or-later`; no `three` dependency; all `20` core assets & `16` architectural components verified; zero false kernel claims, fake emails, or fake commit hashes. |
| **Responsive CSS & Markup Guards** | `node scripts/test-responsive.js` | **PASS (Exit 0)** | `overflow-x: clip`, `:focus-visible`, `min-h-[44px]`, `prefers-reduced-motion`, mobile drawer `aria-expanded` / `aria-controls`, horizontal scrollable showcase tabs. |
| **Production Dist Verification** | `node scripts/verify-production.js` | **PASS (Exit 0)** | `_headers` & `_redirects` copied to `dist/`; all `15` pre-rendered route directories verified; `Total JS Bundle Size: 340.7 KB`; `Total CSS Bundle Size: 34.2 KB`; zero `three-*.js`. |
| **SEO & Structured Data Checks** | `node scripts/test-seo.js` | **PASS (Exit 0)** | Canonical origin, `og-image.png`, JSON-LD entities, all `16` `sitemap.xml` routes & `4` image assets verified; `robots.txt` clean; 404 `noindex, nofollow` verified. |

---

## 2. Live Headless Chromium E2E Verification (`e2e_audit.mjs`)

Served `dist/` locally via HTTP with Cloudflare Pages SPA fallback routing and drove Chromium DevTools Protocol across viewports, interactions, media emulation, and routes:

### A. Responsive Viewport Matrix (`/` Homepage)
All 7 required resolutions reported **0 px horizontal overflow**, **`headerOverlap: false`**, **`brokenImages: []`**, **`clippedImages: []`**, **`leadContrast: 13.39`**, **`btnContrast: 5.17`**, and **9/9 decoded images**:
- `1920 × 1080`, `1440 × 900`, `1366 × 768`, `1024 × 768` (`headerHeight: 73 px`, `h1Size: 68 px`)
- `768 × 1024` (`headerHeight: 73 px`, `h1Size: 48 px`)
- `390 × 844`, `360 × 800` (`headerHeight: 65 px`, `h1Size: 38 px`)

### B. Interactive Controls & Keyboard Accessibility
- **Product Showcase Tabs & Controls:** Clicking `tab-launcher` switched headline to `"Keyboard-First Application Grid"`; clicking Next switched cleanly to `"Focused Openbox Window Management"`.
- **Application Ecosystem Switcher:** Selecting `"Giri Bridge"` updated panel heading cleanly to `"Giri Bridge"`.
- **FAQ Accordion (`#faq-btn-is-it-linux-based`):** `aria-expanded` toggled `"false"` -> `"true"` and `#faq-panel-is-it-linux-based` rendered visibly (`faqAnswerVisible: true`).
- **Keyboard Navigation:** First `Tab` landed directly on `"Skip to main content"` (`A:Skip to main content`).
- **Mobile Navigation Drawer (`390 × 844`):** Opened reliably (`mobileDrawerOpen: true`) with `8` links at `44 px` minimum height (`mobileDrawerMinLinkHeight: 44`), closing cleanly on `Escape` (`mobileDrawerClosedOnEsc: true`).
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `matches: true`, zero dimmed/hidden `.giri-reveal` elements (`hiddenReveals: 0`).

### C. Full 17-Route Crawl (`1440 × 900`)
All 16 valid routes (`/`, `/features`, `/features/application-ecosystem`, `/products/giri-store`, `/products/giri-bridge`, `/products/giri-mobile`, `/editions`, `/gallery`, `/downloads`, `/docs`, `/developers`, `/roadmap`, `/changelog`, `/status`, `/security`, `/about`) passed with `h1s=1`, `overflow=0px`, `brokenImgs=0`, `robots=index, follow`, and `ldValid=true`.
The unknown route (`/nonexistent-route-test`) rendered `NotFoundPage` (`Page Not Found`) with `h1s=1`, `overflow=0px`, `robots=noindex, nofollow`, and empty `<link rel="canonical">`.

### D. Runtime Errors & Network Asset Integrity
- `consoleErrors: []` (Zero)
- `runtimeErrors: []` (Zero)
- `failedAssets: []` (Zero)

---

## 3. Captured Visual Evidence Index

- [`desktop-1920x1080-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/desktop-1920x1080-hero.png)
- [`desktop-1440x900-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/desktop-1440x900-hero.png)
- [`desktop-1440x900-showcase.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/desktop-1440x900-showcase.png)
- [`desktop-1440x900-architecture.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/desktop-1440x900-architecture.png)
- [`desktop-1440x900-footer.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/desktop-1440x900-footer.png)
- [`tablet-768x1024-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/tablet-768x1024-hero.png)
- [`mobile-390x844-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/mobile-390x844-hero.png)
- [`mobile-390x844-drawer.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/mobile-390x844-drawer.png)
- [`mobile-360x800-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/mobile-360x800-hero.png)
- [`route-downloads-1440x900.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/route-downloads-1440x900.png)
- [`route-docs-1440x900.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/route-docs-1440x900.png)
