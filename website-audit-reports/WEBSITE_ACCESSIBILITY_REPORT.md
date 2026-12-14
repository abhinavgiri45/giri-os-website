# Giri OS Website — Accessibility Report

**Audit Method:** Source inspection + Live Chromium DOM/Style/Keyboard/Reduced-Motion verification  
**Evidence Log:** [`e2e_audit_report.json`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/e2e_audit_report.json)

---

## 1. Semantic HTML & Document Structure

- **Skip Navigation:** Rendered first in focus order (`Skip to main content` pointing to `#main-content`), verified by live `Tab` dispatch (`keyboardFirstFocus: "A:Skip to main content"`).
- **Single Heading Hierarchy (`h1Count: 1`):** Every one of all 17 verified routes (`/`, `/features`, `/features/application-ecosystem`, `/products/*`, `/editions`, `/gallery`, `/downloads`, `/docs`, `/developers`, `/roadmap`, `/changelog`, `/status`, `/security`, `/about`, and 404 fallback) renders strictly **one** `<h1>` heading followed sequentially by `<h2>` and `<h3>` headings. Fixed `DocsPage.tsx` markdown `# Title` rendering so article headers map to `<h2>` beneath `<PageHeader>`'s `<h1>`.
- **Landmarks:** Proper `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<section>`, `<aside>`, and `<footer>`.

---

## 2. Contrast & Legibility Verification

Computed sRGB relative luminance contrast measured directly in Chromium across rendered styles:
- **Primary Lead Copy (`.giri-lead` `#CBD5E1` against `#060913` canvas):** **`13.39 : 1`** (exceeds WCAG 2.1 AAA `7.0 : 1`).
- **Primary Action Button (`.giri-btn-primary` `#FFFFFF` against `#2563EB`):** **`5.17 : 1`** (passes WCAG 2.1 AA normal & large text).
- **Muted Text Floor:** Upgraded secondary metadata floor to Slate `#94A3B8` (`--giri-muted`) instead of sub-4.5:1 muted grays.

---

## 3. Keyboard, Focus & Interactive Semantics

- **Global Focus Ring:** Enforced via `:focus-visible { outline: 2px solid #22D3EE; outline-offset: 2px; }` in [`src/styles/globals.css`](file:///C:/Users/abhin/Desktop/giri-os-website/src/styles/globals.css). Removed legacy global `ArrowUp`/`ArrowDown` key interception from [`src/App.tsx`](file:///C:/Users/abhin/Desktop/giri-os-website/src/App.tsx).
- **Mobile Drawer (`Navbar.tsx`):** Menu trigger exposes `aria-expanded` and `aria-controls="mobile-nav-drawer"`; pressing `Escape` closes the drawer (`mobileDrawerClosedOnEsc: true`) and returns focus to the trigger button. All 8 drawer links measure `>= 44px` height (`mobileDrawerMinLinkHeight: 44`).
- **FAQ Accordion (`FaqSection.tsx`):** Native `<button>` triggers paired with `aria-expanded`, `aria-controls`, and `role="region"` panels. Interactive transition (`false -> true`) verified live in Chromium.
- **Showcase & Ecosystem Tabs (`ProductShowcaseSection.tsx`, `ApplicationsSection.tsx`):** Built with native `role="tablist"`, `role="tab"`, `aria-selected`, and `aria-controls`.
- **Modal Lightbox (`Modal.tsx`):** Implements `role="dialog"`, `aria-modal="true"`, Escape-to-close, backdrop click close, and `40px` labeled close button.

---

## 4. Motion & `prefers-reduced-motion`

- `src/styles/globals.css` enforces `@media (prefers-reduced-motion: reduce)` resetting `scroll-behavior: auto`, reducing transition/animation durations, and revealing all `.giri-reveal` elements immediately (`opacity: 1; transform: none`).
- `Reveal.tsx` bypasses observer transitions whenever `prefers-reduced-motion: reduce` matches.
- Live Chromium media emulation (`Emulation.setEmulatedMedia` with `prefers-reduced-motion: reduce`) confirmed `matches: true` and `hiddenReveals: 0`.
