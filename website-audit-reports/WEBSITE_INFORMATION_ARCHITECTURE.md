# Giri OS Website — Information Architecture

**Document Version:** 2.0  
**Target Domain:** `https://giri-os.pages.dev/`  

---

## 1. Architectural Strategy

The redesigned Giri OS website follows a **Unified Editorial Flagship + Preserved Deep-Dive Route** architecture:

1. **Cohesive Flagship Experience (`/`):** Delivers the complete Giri OS product narrative in 10 deliberately paced bands (`Navigation`, `Hero`, `Product Showcase`, `Features`, `Desktop Experience`, `Technology & Architecture`, `Development & Roadmap`, `About Giri OS`, `FAQ`, `Footer`) so any visitor landing on `/` understands the project, inspects genuine screenshots, verifies its real maturity, and answers key questions without navigating across fragmented pages.
2. **Preserved Deep-Dive Routes:** All existing routes (`/features`, `/features/application-ecosystem`, `/products/giri-bridge`, `/products/giri-mobile`, `/products/giri-store`, `/editions`, `/gallery`, `/downloads`, `/docs`, `/developers`, `/roadmap`, `/changelog`, `/status`, `/security`, `/about`) remain active, client-routed, pre-rendered for SEO (`scripts/prerender-seo.js`), and lazy-loaded for optimal bundle performance.

---

## 2. Primary Navigation Architecture

### Top Navigation Bar (Desktop & Mobile)

Streamlined from 16 nested links down to **7 clear, purpose-built items** matching Section 5.A:

| Item | Target | Behavior |
|---|---|---|
| **Official Giri OS Logo** | `/` | Returns to top of Home |
| **Home** | `/` | Scrolls smoothly to Hero / top |
| **Features** | `/#features` | Scrolls to Features on `/` (or navigates to `/#features` from subpages); deep-link to `/features` available inside section |
| **Desktop** | `/#desktop` | Scrolls to Desktop Experience & Showcase on `/` |
| **Applications** | `/#applications` | Scrolls to Application Ecosystem on `/` |
| **Development** | `/#development` | Scrolls to Development & Roadmap on `/` |
| **About** | `/#about` | Scrolls to About Giri OS on `/` |
| **Get Giri OS** (Primary CTA) | `/downloads` | Navigates to Downloads & Release Status page |

Mobile (`< 1024px`) renders the official logo, compact `Get Giri OS` button (or inside drawer on `< 380px`), and an accessible drawer trigger (`aria-expanded`, `aria-controls`, Escape-to-close) opening a clean vertical drawer with generous `>= 44px` tap targets.

---

## 3. Homepage Section Hierarchy (`HomePage.tsx`)

### Section 01 — Hero (`#home`)
- **Eyebrow:** `Debian 12 Bookworm Base · Active Stabilization`
- **Headline (`<h1>`):** `A new way to experience computing.`
- **Description:** Concise, accurate positioning: Giri OS is an independently engineered, Debian-based Linux desktop operating system featuring the Giri Space desktop environment, glassmorphic interface design, and a modular application ecosystem — built without telemetry or bloat.
- **CTAs:**
  - Primary: `Explore Giri OS` -> smooth scrolls to `#showcase`
  - Secondary: `Explore Development` -> smooth scrolls to `#development`
  - Subtle text note beneath CTAs: Honest notice that Giri OS is currently in pre-release development and a public ISO is not yet available for general installation (links to `/downloads`).
- **Centerpiece Visual:** Hardware-framed, responsive showcase displaying the verified live Giri Space desktop (`01_minimal_desktop_horizon.webp`), accompanied by crisp factual metadata (`Debian 12 Bookworm`, `Linux 6.1 LTS`, `x86_64`, `GPL-3.0-or-later`).

### Section 02 — Product Showcase (`#showcase`)
- Interactive full-stage showcase rail presenting **7 verified OS screenshots** captured from the real `abhinavgiri45/giri-os` build:
  1. `Giri Space Desktop` — Top status panel, centered clock, and floating dock over *Giri Horizon*.
  2. `Desktop Overview & Dock` — Workspace overview telemetry, top menu bar, and floating glass dock (`01_complete_desktop.webp`).
  3. `Giri Launcher` — Keyboard-first application grid, category tabs, virtual workspaces, and session controls (`02_giri_launch_menu_open.webp`).
  4. `Desktop Windows` — Terminal (`giri-info` + `uname -a`) and `Giri Files` window side by side (`giri-desktop.jpg`).
  5. `System Controls` — Quick Settings flyout (connectivity, PipeWire audio, Night Light, performance profile) (`03_giri_quick_settings_open.webp`).
  6. `Lock Screen` — PAM-backed session lock screen with official aerodynamic G emblem (`04_lock_screen.webp`).
  7. `Applications & Installer` — `Giri Store` application catalog (`06_giri_store_marketplace.webp`) and live installer welcome (`03_installer_welcome.webp`).
- Links cleanly to `/gallery` for full wallpaper and screenshot browsing.

### Section 03 — Features & Capabilities (`#features`)
- Structured architectural matrix separating **current implementation maturity** honestly:
  - `Giri Space Desktop Environment` (`In Stabilization` — X11, Openbox, Picom, top panel, dock, launcher, lock screen)
  - `Giri GlassKit` (`Phase 2 Native · Not in ISO` — C++20 & Qt 6 glass design system with 3 hardware-aware tiers: Full, Restrained, SolidFallback)
  - `Native Platform Libraries` (`Phase 2 Native · Not in ISO` — C17 `libgirihw` hardware profiler & `libgirisys` D-Bus/audio/X11 services)
  - `Giri Files` (`Implemented Prototype · Stabilizing` — local file browser with XDG Trash & dual views)
  - `Giri Store` (`In Development` — APT + Flatpak unified catalog; privileged actions under stabilization)
  - `Giri Bridge` (`Experimental` — Wine-based Windows `.exe`/`.msi` prefix compatibility layer)
  - `Giri Mobile` (`Experimental` — Android `.apk` / Waydroid-oriented runtime & input mapping prototype; not active on Debian 12 live ISO)
  - `Boot & Installer Pipeline` (`In Stabilization` — GRUB2 theme, Plymouth splash, Giri Installer & OOBE)
- Links to `/features` for filterable catalog inspection.

### Section 04 — Applications Ecosystem (`#applications`)
- Focused interactive 3-tab showcase highlighting `Giri Store`, `Giri Bridge`, and `Giri Mobile`, pairing each with its genuine UI screenshot, real capabilities, and explicit technical boundaries (no inflated `"Verified"` claims), linking to `/features/application-ecosystem` and `/products/*`.

### Section 05 — Desktop Experience (`#desktop`)
- Editorial narrative + visual triptych illustrating the 5 pillars of Giri Space & Giri GlassKit:
  1. Hardware-aware glassmorphism (`Full` -> `Restrained` -> `SolidFallback`)
  2. Controlled transparency & readability (WCAG contrast verified in `GlassTokens.cpp`)
  3. Refined visual depth (Openbox margins, Picom compositing, zero desktop clutter)
  4. Thoughtful window & workspace management (4 workspaces, floating dock, keyboard-first launcher)
  5. Consistent application experience (unified dark surface language across shell, store, files, and settings)

### Section 06 — Technology & Architecture (`#architecture`)
- Clear two-tier architecture map separating:
  - **Core OS & Desktop Session (ISO Target):** Debian 12 Bookworm, Linux 6.1 LTS upstream kernel, X11, Openbox, Picom, Python 3.
  - **Phase 2 Native Engineering (`native/` — Standalone, Not Yet Integrated into ISO):** C17 (`libgirihw`, `libgirisys`), C++20, Qt 6 (`GiriGlassKit`), CMake.
- Explicit clarification: Giri OS builds on Debian GNU/Linux and the upstream Linux kernel; it does not claim an independent kernel.

### Section 07 — Development & Roadmap (`#development`)
- Transparent milestone tracker showing verified states (`Completed`, `In Stabilization`, `Phase 2 Native`, `Planned`) without fictional percentages or fabricated release dates.
- Clear explanation of current release blockers before public ISO publication (UEFI El Torito boot validation, PolicyKit privilege alignment, desktop session stabilization, native `.deb` packaging), linking to `/roadmap`, `/status`, `/changelog`, `/developers`, and `/downloads`.

### Section 08 — About Giri OS (`#about`)
- Concise editorial statement on why Giri OS exists, design philosophy, technical direction, open-source commitments (`GPL-3.0-or-later` & `CC BY 4.0`), and long-term ambition.
- **Leadership & Attribution:** Appropriately identifies **Abhinav Giri** as **Founder & Lead Architect** (consistent with public project metadata, without overusing the name elsewhere on the homepage).

### Section 09 — Frequently Asked Questions (`#faq`)
- Accessible accordion answering:
  1. What is Giri OS?
  2. Is it Linux-based?
  3. Which architecture does it support?
  4. Is it ready for public installation?
  5. What is its application compatibility direction?
  6. Is it open source?
  7. How can people contribute?

### Section 10 — Footer
- Clean 4-column desktop grid (`Brand & Tagline` + `Explore` + `Ecosystem` + `Project & Source`) with official logo, concise description, verified GitHub repository links (`giri-os`, `giri-os-website`, `CONTRIBUTING.md`, `LICENSE`), website routes, and GPL-3.0-or-later copyright notice.

---

## 4. Complete Route Map & SEO Canonicalization

All routes under `https://giri-os.pages.dev`:
- `/` — Flagship Overview
- `/features` — Filterable Component & Subsystem Matrix
- `/features/application-ecosystem` — Ecosystem Overview (Store, Bridge, Mobile)
- `/products/giri-bridge` — Giri Bridge Architecture & Status
- `/products/giri-mobile` — Giri Mobile Architecture & Status
- `/products/giri-store` — Giri Store Architecture & Status
- `/editions` — Standard, Developer (Planned), and Minimal Profiles
- `/gallery` — Curated Screenshots, Boot Assets & Official Wallpapers
- `/downloads` — Pre-Release ISO Status, System Requirements & Testing Guidance
- `/docs` — Searchable Technical Knowledge Base
- `/developers` — Build Pipeline, Native CMake Stack & Contribution Guide
- `/roadmap` — Milestone Status & Stabilization Track
- `/changelog` — Genesis Development Updates & Known Issues
- `/status` — Subsystem Verification Matrix & Verified Repository Snapshot
- `/security` — Security Posture, Debian Provenance & GitHub Advisories
- `/about` — Project Philosophy, Leadership & Open-Source Licensing
- `/*` — Accessible 404 Not Found Page
