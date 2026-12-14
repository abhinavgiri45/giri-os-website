# Light, Dark & System Theme Architecture Report

**Scope:** Zero-flash dual neutral theme system (`Light`, `Dark`, `System`) across all components, 17 routes, and modals  
**Status:** Verified in Chromium (`task-773`, `verify_motion_and_theme.mjs`)

---

## 1. Neutral Design Token Architecture

All violet/purple surfaces were replaced with CSS custom property tokens defined in `src/styles/globals.css` and mapped cleanly inside `tailwind.config.js` (`giri.bg`, `giri.bgSecondary`, `giri.surface`, `giri.surfaceSubtle`, `giri.surfaceElevated`, `giri.border`, `giri.borderStrong`, `giri.text`, `giri.secondary`, `giri.muted`, `giri.accent`, `giri.accentHover`, `giri.accentText`).

| Token Role | Light Theme (`html.light`) | Dark Theme (`html.dark`) | Purpose |
| :--- | :--- | :--- | :--- |
| Primary Background (`--giri-bg`) | `#FFFFFF` (`rgb(255, 255, 255)`) | `#000000` (`rgb(0, 0, 0)`) | Crisp editorial canvas matching flagship hardware/OS benchmarks |
| Secondary Canvas (`--giri-bg-secondary`) | `#F5F5F7` | `#111111` | Alternating section contrast bands & sticky sub-header |
| Card / Elevated Surfaces | `#FFFFFF` / `#F0F0F4` | `#1D1D1F` / `#272729` | Restrained surface depth without violet or glowing tints |
| Primary / Secondary Ink | `#1D1D1F` / `#52555E` | `#F5F7FA` / `#A7B0BD` | High-contrast typographic hierarchy |
| Brand Accent (Controlled) | `#0066FF` (Electric Blue) | `#0066FF` / `#38BDF8` text highlights | Preserves official Giri OS blue-to-cyan G brand mark cleanly |

---

## 2. Zero-FOUC Pre-Paint Bootstrap & OS Preference Tracking

- **`index.html` Pre-Paint Script:** Synchronous `<script>` executes inside `<head>` before initial CSS layout/paint, reads `localStorage` preference (`giri-os-theme`), evaluates `window.matchMedia('(prefers-color-scheme: dark)')` when unset or set to `system`, applies `html.light` or `html.dark` + `data-theme`, and synchronizes `<meta name="theme-color">`.
- **Provider & Control (`src/hooks/useTheme.tsx`, `src/components/ThemeSwitcher.tsx`):** Accessible `role="radiogroup"` switcher (`Light`, `Dark`, `System`) embedded in both the desktop top navbar and mobile navigation drawer, supporting full Left/Right arrow-key navigation and real-time OS preference listener updates.

---

## 3. Verified Post-Edit Chromium Contrast & Reload Telemetry (`verification_results.json`)

Measured programmatically on the production build (`dist/`) in headless Chromium after the final edit:

| State Tested | HTML Class & Attribute | Computed `body` Background | H1 Contrast | Lead Text Contrast | Primary CTA Contrast | Secondary CTA Contrast |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **System -> Light (`prefers-color-scheme: light`)** | `light` / `data-theme="light"` | `rgb(255, 255, 255)` | **16.83 : 1** | **7.91 : 1** | **5.17 : 1** | **16.83 : 1** |
| **System -> Dark (`prefers-color-scheme: dark`)** | `dark` / `data-theme="dark"` | `rgb(0, 0, 0)` | **19.29 : 1** | **8.16 : 1** | **5.17 : 1** | **15.46 : 1** |
| **Explicit Switch -> Light** | `light` / `data-theme="light"` | `rgb(255, 255, 255)` | **16.83 : 1** | **7.91 : 1** | **5.17 : 1** | **16.83 : 1** |
| **Explicit Switch -> Dark + Full Page Reload** | `dark` / `data-theme="dark"` | `rgb(0, 0, 0)` | **19.29 : 1** | **8.16 : 1** | **5.17 : 1** | **15.46 : 1** |

- All text roles exceed WCAG 2.1 AA (`4.5:1` normal text, `3:1` large text) across both Light and Dark themes.
- Both desktop (`after-desktop-dark-1440x900-hero.png`, `after-desktop-light-1440x900-hero.png`, `after-desktop-light-1440x900-architecture.png`, `after-desktop-dark-1440x900-footer.png`) and mobile (`after-mobile-light-390x844-hero.png`, `after-mobile-dark-390x844-drawer.png`) captures show consistent surface parity with zero stranded purple sections.
