# Giri OS Website — Responsiveness Report

**Audit Method:** Live Headless Chromium (`e2e_audit.mjs` over HTTP serving `dist/`)  
**Data Evidence:** [`e2e_audit_report.json`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/e2e_audit_report.json)

---

## 1. Multi-Viewport Matrix Results

Every required desktop, laptop, tablet, and mobile viewport passed with **0 px horizontal overflow**, **no overlapping navigation elements**, **0 clipped images**, and **100% decoded visual assets**:

| Viewport | `scrollWidth` / `clientWidth` | Overflow | Navbar Height | Nav Overlap | Loaded Images | Broken / Clipped Images |
|---|---|---|---|---|---|---|
| `1920 × 1080` | `1912 / 1912` | `0 px` | `73 px` | `false` | `9 / 9` | `0 / 0` |
| `1440 × 900` | `1432 / 1432` | `0 px` | `73 px` | `false` | `9 / 9` | `0 / 0` |
| `1366 × 768` | `1358 / 1358` | `0 px` | `73 px` | `false` | `9 / 9` | `0 / 0` |
| `1024 × 768` | `1016 / 1016` | `0 px` | `73 px` | `false` | `9 / 9` | `0 / 0` |
| `768 × 1024` | `768 / 768` | `0 px` | `73 px` | `false` | `9 / 9` | `0 / 0` |
| `390 × 844` | `390 / 390` | `0 px` | `65 px` | `false` | `9 / 9` | `0 / 0` |
| `360 × 800` | `360 / 360` | `0 px` | `65 px` | `false` | `9 / 9` | `0 / 0` |

---

## 2. Responsive Layout Architecture

- **Typography Fluidity:** Observed `<h1>` font size scales intentionally from `68px` (`1024px–1920px`) -> `48px` (`768px` tablet) -> `38px` (`360px–390px` mobile) while maintaining constant `16px` readable base text.
- **Navigation Adaptation (`Navbar.tsx`):**
  - `>= 1024px`: Renders single-row horizontal navigation (`Home` through `About` + `Get Giri OS` CTA).
  - `640px–1023px` (Tablet): Renders logo, `Get Giri OS` pill, and `44 × 44px` menu drawer button cleanly without crowding.
  - `< 640px` (`360px` & `390px` mobile): Relocates CTA inside the full-height `#mobile-nav-drawer` with `8` navigable links verified at `>= 44px` touch target height.
- **Interactive Tab Strips & Tables:**
  - `ProductShowcaseSection` tabs scroll smoothly within a bounded `overflow-x-auto` container instead of pushing container width beyond mobile viewports.
  - Hardware requirements tables (`DownloadsPage`) and markdown comparison tables (`DocsPage`) wrap inside explicit `overflow-x-auto` containers.
- **All 17 Routes Tested at `1440 × 900`:** Every route reported `overflowPx: 0`.

---

## 3. Visual Capture Evidence

- Desktop Hero (`1920 × 1080`): [`desktop-1920x1080-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/desktop-1920x1080-hero.png)
- Desktop Hero (`1440 × 900`): [`desktop-1440x900-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/desktop-1440x900-hero.png)
- Desktop Showcase (`1440 × 900`): [`desktop-1440x900-showcase.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/desktop-1440x900-showcase.png)
- Desktop Footer & FAQ (`1440 × 900`): [`desktop-1440x900-footer.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/desktop-1440x900-footer.png)
- Tablet Hero (`768 × 1024`): [`tablet-768x1024-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/tablet-768x1024-hero.png)
- Mobile Hero (`390 × 844`): [`mobile-390x844-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/mobile-390x844-hero.png)
- Mobile Drawer Open (`390 × 844`): [`mobile-390x844-drawer.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/mobile-390x844-drawer.png)
- Narrow Mobile Hero (`360 × 800`): [`mobile-360x800-hero.png`](file:///C:/Users/abhin/Desktop/giri-os-website/website-audit-reports/evidence/mobile-360x800-hero.png)
