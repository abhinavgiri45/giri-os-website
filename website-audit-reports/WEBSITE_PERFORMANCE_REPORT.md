# Giri OS Website — Performance Report

**Build Command:** `npm.cmd run build` (`tsc && vite build && node scripts/prerender-seo.js`)  
**Verification Output:** Latest build log (`task-500`) + [`verify-production.js`](file:///C:/Users/abhin/Desktop/giri-os-website/scripts/verify-production.js)

---

## 1. Before vs. After Production Bundle Metrics

Eliminating unused `Three.js` (`three`, `@types/three`), removing WebGL hero rendering loops, and switching all 16 secondary routes to `React.lazy` code splitting sharply reduced both total shipped code and initial first-paint JavaScript:

| Metric | Legacy Baseline (`INITIAL_AUDIT`) | Redesigned Production Build (`dist/`) | Reduction |
|---|---|---|---|
| **Initial JS Loaded on `/`** (`vendor` + `index` + `icons`) | `1,037.2 KB` (eager monolith + Three.js) | `243.09 kB` (`73.19 kB` gzip) | **`-76.6%` raw JS on initial route** |
| **Total JS Across All Lazy Chunks** | `1,037.2 KB` (`491.4 KB` `three-*.js`) | `340.7 KB` binary (`node verify-production.js`) | **`-67.2%` total JS footprint** |
| **Production CSS Size** | `66.6 KB` | `34.2 KB` binary (`35.01 kB` Vite / `7.27 kB` gzip) | **`-48.6%` binary CSS payload** |
| **3D / Runtime Animation Deps** | `three@^0.170.0` (WebGL loop) | `0` runtime 3D/animation libraries | Eliminated WebGL GPU/CPU frame loop |
| **Secondary Route Loading** | Eagerly bundled all 16 routes upfront | `1.25 kB – 45.22 kB` lazy per route | On-demand chunk hydration |

---

## 2. Production Chunk Breakdown (`vite build`)

Observed verbatim from the post-final-edit `vite v5.4.21` output:
- `dist/index.html`: `7.68 kB` (`gzip: 2.18 kB`)
- `dist/assets/index-Bm1uyOoF.css`: `35.01 kB` (`gzip: 7.27 kB`)
- **Initial Home (`/`) JS Chunks:**
  - `vendor-Y5uE-zk5.js`: `133.93 kB` (`gzip: 43.12 kB`)
  - `index-BsCHMQDD.js`: `87.93 kB` (`gzip: 23.97 kB`)
  - `icons-CFYgtJgy.js`: `21.23 kB` (`gzip: 6.10 kB`)
- **On-Demand Lazy Route Chunks (loaded only upon navigation):**
  - `DocsPage-Dfqn15nG.js`: `45.22 kB` (`gzip: 15.93 kB`) — isolates `src/data/docs.ts` cleanly from `/`
  - `GalleryPage-CXTwWfiY.js`: `8.89 kB` (`gzip: 2.96 kB`)
  - `DownloadsPage-BPb0bdpN.js`: `6.68 kB` (`gzip: 2.06 kB`)
  - `StatusPage-CQOTSPEC.js`: `5.55 kB` (`gzip: 2.22 kB`)
  - Remaining 12 routes & shared UI chunks (`EditionsPage`, `AboutPage`, `ChangelogPage`, `SecurityPage`, `FeaturesPage`, `DevelopersPage`, `ApplicationEcosystemPage`, `RoadmapPage`, `developers`, `GiriMobilePage`, `GiriBridgePage`, `GiriStorePage`, `NotFoundPage`, `CodeBlock`, `PageHeader`): `1.25 kB – 5.08 kB` each

---

## 3. Media Asset & Caching Efficiency

- Converted hero and OS screenshots to `.webp` under [`public/screenshots/os/`](file:///C:/Users/abhin/Desktop/giri-os-website/public/screenshots/os) (`17.6 KB`–`77.2 KB`), removing `3.8 MB` of legacy unreferenced `before/` and `after/` captures and unused stub wallpaper PNGs.
- Hero centerpiece screenshot (`giri-space-desktop.webp`, `40.9 KB`) uses `fetchPriority="high"` and explicit `width={1366} height={768}` attributes for layout stability. Below-the-fold showcase, desktop experience, and gallery imagery use native `loading="lazy"`.
- Scroll reveals use lightweight CSS transitions triggered once via `IntersectionObserver` without continuous `requestAnimationFrame` loops.
- Cloudflare Pages [`public/_headers`](file:///C:/Users/abhin/Desktop/giri-os-website/public/_headers) preserves `Cache-Control: public, max-age=31536000, immutable` for `/assets/*`.
