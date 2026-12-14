# Giri OS Visual Design System

**Version:** 2.0 (Editorial Dark Redesign)  
**Brand Alignment:** Derived directly from Giri OS's official aerodynamic gradient G emblem and native `GiriGlassKit` color/surface tokens (`native/cpp/giri-glass/src/GlassTokens.cpp`).  

---

## 1. Brand Identity & Core Principles

- **Product Name:** Giri OS
- **Official Tagline:** *A new way to experience computing.*
- **Official Logo:** Aerodynamic blue-to-cyan gradient `G` emblem paired with crisp `Giri OS` wordmark (`public/logo/giri-os-icon.png`, `public/logo/giri-os-logo.svg`, `public/logo/giri-os-dark.svg`). Never substituted with generated graphics or legacy Giri Orbit iconography.
- **Visual Direction:** Dark-first editorial technology aesthetic combining midnight navy & deep charcoal depth, restrained electric blue & cyan lighting, disciplined hairline borders, generous breathing room, and authentic OS screenshots as visual anchors.

---

## 2. Color Palette & Surface Hierarchy

Harmonized with `GiriGlassKit::paletteFor(ThemeMode::Dark)`:

| Token | Hex / Value | Usage | Contrast vs `#060913` |
|---|---|---|---|
| `--giri-canvas` | `#060913` | Primary page canvas (Midnight Navy) | Base |
| `--giri-charcoal` | `#0B0F19` | Alternating section band (Deep Charcoal) | — |
| `--giri-surface` | `#0F1626` | Elevated panels & cards (`Level 2/4`) | — |
| `--giri-surface-elevated` | `#161F33` | Interactive hover / elevated containers (`Level 3`) | — |
| `--giri-glass` | `rgba(11, 15, 25, 0.72)` | Translucent navbar, overlays, glass showcase frames | — |
| `--giri-border` | `rgba(148, 163, 184, 0.14)` | Hairline 1px section & card dividers | — |
| `--giri-border-strong` | `rgba(148, 163, 184, 0.26)` | Focused / hovered structural outlines | — |
| `--giri-blue` | `#2563EB` | Primary interactive action fill (Electric Blue) | — |
| `--giri-blue-bright` | `#3B82F6` | Hover / focus blue highlight | — |
| `--giri-cyan` | `#06B6D4` | Secondary accent, telemetry markers, focus rings | — |
| `--giri-cyan-bright` | `#22D3EE` | Monospace eyebrow labels, subtle text accents | 10.6 : 1 |
| `--giri-text` | `#F8FAFC` | Primary headings & high-emphasis body copy | 18.4 : 1 (AAA) |
| `--giri-text-secondary` | `#CBD5E1` | Standard editorial paragraphs & descriptions | 12.6 : 1 (AAA) |
| `--giri-text-muted` | `#94A3B8` | Captions, secondary labels, metadata | 7.6 : 1 (AAA) |

### Restrained Status Tokens

Used exclusively for honest component & milestone classification:

| Status | Dot / Text Color | Background | Border |
|---|---|---|---|
| **Implemented Prototype** / **Completed** | `#34D399` | `rgba(16, 185, 129, 0.10)` | `rgba(16, 185, 129, 0.28)` |
| **In Stabilization** / **In Progress** | `#22D3EE` | `rgba(6, 182, 212, 0.10)` | `rgba(6, 182, 212, 0.28)` |
| **Experimental** | `#FBBF24` | `rgba(245, 158, 11, 0.10)` | `rgba(245, 158, 11, 0.28)` |
| **Phase 2 Native (Not in ISO)** | `#60A5FA` | `rgba(59, 130, 246, 0.10)` | `rgba(59, 130, 246, 0.28)` |
| **Planned** | `#CBD5E1` | `rgba(148, 163, 184, 0.08)` | `rgba(148, 163, 184, 0.22)` |

---

## 3. Typography Scale & Rhythm

- **Display / Headings:** `'Space Grotesk'`, `'Inter'`, system-ui, sans-serif. Tight tracking (`-0.03em`) on H1/H2 for editorial authority.
- **Body & UI:** `'Inter'`, system-ui, sans-serif. Standard body `16px–18px` with `1.65` line-height and `60–65ch` max measure.
- **Technical / Metadata:** `'JetBrains Mono'`, monospace. Used sparingly for section indices (`01 / 07`), architecture tags (`x86_64`, `C17`, `Qt 6`), and build paths.

| Role | Size (Mobile -> Desktop) | Weight | Tracking | Line Height |
|---|---|---|---|---|
| **Hero H1** | `2.5rem (40px)` -> `4.25rem (68px)` | 700 | `-0.03em` | `1.05` |
| **Section H2** | `1.875rem (30px)` -> `3.0rem (48px)` | 700 | `-0.025em` | `1.12` |
| **Feature / Subheading H3** | `1.25rem (20px)` -> `1.5rem (24px)` | 600 | `-0.015em` | `1.25` |
| **Lead Copy** | `1.0625rem (17px)` -> `1.25rem (20px)` | 400 | `-0.005em` | `1.6` |
| **Body Copy** | `0.9375rem (15px)` -> `1rem (16px)` | 400 | `0` | `1.65` |
| **Eyebrow / Section Index** | `0.75rem (12px)` | 600 | `0.12em` | `1.2` |

---

## 4. Layout System, Spacing & Glass Restraint

- **Container Width:** `max-w-7xl` (`1280px`) with `px-5 sm:px-8 lg:px-10`.
- **Section Pacing:** Alternating `#060913` (Midnight Navy) and `#0B0F19` (Deep Charcoal) horizontal bands separated by subtle `1px solid rgba(148, 163, 184, 0.12)` borders, with `py-20 sm:py-28 lg:py-32` vertical rhythm.
- **Corner Radius Discipline:** Avoid oversized `rounded-3xl` bubble cards. Standardize on sharp, architectural radii:
  - Structural frames & media stages: `rounded-2xl` (`16px`)
  - Editorial panels & cards: `rounded-xl` (`12px`)
  - Buttons, inputs & pills: `rounded-lg` (`8px`) or `rounded-full` (`9999px`) for compact status chips & primary pills.
- **Glass Surfaces:** Restrained `backdrop-filter: blur(14px)` with top specular hairline (`inset 0 1px 0 rgba(248, 250, 252, 0.08)`), zero neon bloom or multi-color blurred blobs behind every card.
- **Atmospheric Lighting:** A single subtle radial horizon illumination behind the hero desktop frame and a restrained radial blue/cyan sheen in the showcase stage, inspired by the *Giri Horizon* desktop wallpaper.

---

## 5. Interactive Controls & Motion Discipline

- **Primary Button (`.giri-btn-primary`):** Solid electric blue (`#2563EB` -> `#1D4ED8` hover) with `#FFFFFF` crisp text (contrast > 4.6:1 / large bold UI), `min-h-[44px]`, crisp focus ring (`2px solid #22D3EE`, `outline-offset: 2px`).
- **Secondary Button (`.giri-btn-secondary`):** High-contrast translucent charcoal (`rgba(15, 23, 42, 0.85)`), `1px solid rgba(148, 163, 184, 0.28)`, `#F8FAFC` text (> 14:1 contrast!), hover border `#38BDF8`.
- **Motion Rules:**
  - CSS-first scroll reveal transitions (`IntersectionObserver` + `opacity`/`transform` only, GPU-composited).
  - Subtle parallax / hover elevation (`translateY(-2px)`).
  - Strictly disables all transitions and reveals when `@media (prefers-reduced-motion: reduce)` is active.
  - Zero third-party animation or WebGL libraries required.

---

## 6. Anti-Patterns Strictly Prohibited

- No bright white default or random violet/magenta/emerald rainbow card gradients.
- No fake CSS/HTML operating system mockups, fake terminal typing animations, or fake live telemetry spinners.
- No emoji feature illustrations or decorative icon boxes on every paragraph.
- No MintBug OS branding, colors, ladybug/pastel motifs, or copied layouts.
- No Giri Orbit swirl iconography or independent-kernel claims.
