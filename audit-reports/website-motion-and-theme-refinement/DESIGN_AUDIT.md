# Giri OS Website — Design Audit & Flagship Template Architecture

**Repository:** `giri-os-website` (`C:\Users\abhin\Desktop\giri-os-website`)  
**Inspiration Benchmarks:** `https://mintbugos.in/` (neutral dark/light craft) & `https://www.awwwards.com/sites/insta360-x6` / `https://www.insta360.com/product/insta360-x6` (flagship editorial layout, visual rhythm, and motion discipline)  
**Target Live URL:** `https://giri-os.pages.dev/`

---

## 1. Root Causes Found in Initial Website Audit

1. **Artificial Violet/Purple Cast:** Previous dark surfaces relied on indigo/violet-tinted radial atmospheres (`#060913` + indigo glow overlays), making the site resemble a generic template rather than an engineered operating system.
2. **Low Structural Hierarchy & Monotonous Card Grids:** Repeated card blocks diluted primary engineering proof points and lacked flagship editorial pacing (asymmetric studio hero, constrained bento showcase, full-bleed product band, sticky left-rail specifications).
3. **Static Section Transitions & No Theme Switcher Parity:** No real `Light`/`Dark`/`System` theme architecture or coherent scroll-linked motion choreography existed across the landing page and 15+ subroutes.

---

## 2. Insta360 X6 Structural Adaptation for Giri OS

While preserving Giri OS's original aerodynamic gradient **G** logo, official tagline (**"A new way to experience computing."**), Debian 12 Bookworm (`amd64`, upstream Linux 6.1 LTS) architecture, honest `0.1 Genesis` pre-release posture, and **Abhinav Giri — Founder & Lead Architect** attribution, the landing flow (`src/pages/HomePage.tsx`) was rebuilt around the flagship editorial cadence studied on Insta360 X6:

| Section Band | Component | Template Discipline Applied |
| :--- | :--- | :--- |
| **Navigation & Sub-Header** | `src/components/Navbar.tsx` | Single-row fixed global navbar (`64px`) + sticky `52px` product sub-header (`Giri OS · 0.1 Genesis`, interactive chapter dropdown, top scroll progress hairline, `Gallery` / `Comparison` / `Specs` quick links, `Release Status` CTA). |
| **Hero Stage** | `src/components/sections/HeroSection.tsx` | Asymmetric two-column flagship composition: bold `64px` display scale headline, concise engineering copy, stacked `6px`-radius primary CTA (`Explore Giri OS`) + horizon-preview secondary CTA (`View OS Tour`), honest ISO status disclosure, and studio-lit Giri Space live build capture with scroll-linked depth & corner tightening. |
| **Flagship Bento Grid** | `src/components/sections/FlagshipBentoSection.tsx` | Constrained 4-row flagship bento grid (`960px` max container, `16px` radius & gap) pairing authentic Giri Space desktop, launcher, onboarding wizard, Lock/GlassKit, and Debian 12 / Phase 2 native cards. |
| **Desktop Experience & Stats** | `src/components/sections/DesktopExperienceSection.tsx` | Giant typographic statement (`Glassmorphism shaped by clarity`), interactive Dark/Light OS frame switcher showcasing authentic screenshots, and 3-column architectural stat summary. |
| **Product Tour & Contrast Band** | `src/components/sections/ProductShowcaseSection.tsx` | Interactive multi-slide showcase with floating bottom capsule tab bar (`Easy from first boot.`) covering Desktop, Launcher, Onboarding, Lock Screen, and Wallpaper captures. |
| **Application Ecosystem** | `src/components/sections/ApplicationsSection.tsx` | Split layout matching authentic visual framing with an interactive 3-row ecosystem accordion (`Giri Store`, `Giri Bridge`, `Giri Mobile`) that honestly separates integrated scripts, prototypes, and planned components. |
| **Engineering & Comparison** | `src/components/sections/DevelopmentSection.tsx` | 3-column architectural milestone pillars + accessible modal detail inspect triggers (`+`), followed by a clean 2-column side-by-side comparison (`Giri OS 0.1` vs `Native Phase 2`). |
| **Specs, FAQ & About** | `src/components/sections/ArchitectureSection.tsx`, `src/components/sections/AboutSection.tsx` | Sticky `240px` left-rail index with active `2px` blue indicator across `System Core`, `Desktop Shell`, `Native Phase 2`, `Compatibility & Store`, and `FAQ` (interactive accordion), closing into founder attribution (`Abhinav Giri`) and pre-release action banner. |

---

## 3. Ground-Truth Brand & Honesty Guardrails (`test-runner.js` Enforced)

Automated source verification (`scripts/test-runner.js`) validates every build against strict brand and technical accuracy rules:
- Zero violet/purple/indigo utility classes (`violet-`, `purple-`, `indigo-` blocked).
- Zero independent kernel claims (`Debian 12 Bookworm`, upstream `Linux 6.1 LTS`, `x86_64`).
- Honest pre-release messaging (`0.1 Genesis` ISO withheld during active stabilization; standalone `native/` C17/C++20/Qt 6 components transparently labeled Phase 2 / experimental).
- Complete asset integrity: all 20 core verified screenshots, wallpapers, SVG logo/favicon, and Cloudflare deployment files (`public/_headers`, `public/_redirects`, `sitemap.xml`, `robots.txt`) preserved.

---

## 4. Before & After Visual Evidence

- **Before Reference Captures:** `audit-reports/website-motion-and-theme-refinement/before/` (`live-prod-1440x900-dark.png`, `live-prod-1440x900-light.png`, `live-prod-mobile-390x844.png`, `local-desktop-1440x900-hero.png`, `local-desktop-1440x900-showcase.png`, `local-desktop-1440x900-footer.png`, `local-mobile-390x844-hero.png`)
- **After Final Captures:** `audit-reports/website-motion-and-theme-refinement/after/` (`after-desktop-dark-1440x900-hero.png`, `after-desktop-light-1440x900-hero.png`, `after-desktop-dark-1440x900-bento.png`, `after-desktop-light-1440x900-showcase.png`, `after-desktop-dark-1440x900-applications.png`, `after-desktop-light-1440x900-architecture.png`, `after-desktop-dark-1440x900-footer.png`, `after-mobile-light-390x844-hero.png`, `after-mobile-dark-390x844-drawer.png`, and additional viewport captures).
