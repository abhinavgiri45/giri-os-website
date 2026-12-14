# Animation, Scroll Choreography & Page Transition Report

**Animation Engine:** `framer-motion@^11.15.0` (isolated Vite chunk `motion-*.js`, `129.58 kB` / `43.09 kB` gzip)  
**Motion Accessibility:** `<MotionConfig reducedMotion="user">` wrapped globally in `src/App.tsx`

---

## 1. Motion Design System & Primitives (`src/components/motion/MotionPrimitives.tsx`)

All site motion uses restrained cubic-bezier curves (`GIRI_EASE = [0.22, 1, 0.36, 1]`) and damped spring physics (`GIRI_SPRING`) paired strictly with GPU-friendly `opacity`, `transform`, and subtle `clip-path` transitions:

| Primitive | Role & Behaviour | Usage Scope |
| :--- | :--- | :--- |
| **`ScrollProgressBar`** | Continuous top hairline driven by Framer `useScroll` + `useSpring` | Pinned at the bottom edge of the sticky sub-header in `Navbar.tsx` |
| **`MaskedText` / `RevealSection`** | Viewport-triggered (`once: true`, `-60px` margin) upward entrance (`y` + `opacity`) | Section eyebrows, headlines, and editorial prose across Home & subroutes |
| **`StaggerGrid` & `StaggerItem`** | Coordinated `0.07s` staggered item entry without blocking user clicks | Flagship bento cells, engineering milestone cards, comparison columns |
| **`ClipRevealFrame`** | Scroll-responsive container clip & scale settling into place | Hero studio frame, desktop tour captures, showcase slides |

---

## 2. Hero, Navigation & Interactive Choreography Inventory

1. **Choreographed Above-the-Fold Hero (`HeroSection.tsx`):**
   - Eyebrow badge (`Giri OS · 0.1 Genesis`), 3-line display headline (`A new way to experience computing.`), concise subtitle, stacked `Explore Giri OS` & `View OS Tour` CTAs, and live build capture enter cleanly in a tight staggered cadence on load without delaying interaction.
   - **Scroll-Linked Parallax Proof (`verification_results.json`):** At `scrollY = 0`, the hero visual frame starts at `transform: none`, `clipPath: inset(0px 10px round 18px)`. After scrolling down, Chromium measured `transform: matrix(1.0131, 0, 0, 1.0131, 0, -15.3228)` and `clipPath: inset(0px round 14px)`.
2. **Navbar & Sticky Sub-Header (`Navbar.tsx`):**
   - Animated chapter selector dropdown (`chapterMenuOpen: "true"` verified), active section indicator pills, hover-revealed right-edge index rail (`SectionIndexRail.tsx` on `min-[1440px]`), and animated mobile drawer (`drawerOpen: true`, `drawerClosedOnEsc: true` verified).
3. **Interactive Product Sections:**
   - **Product Showcase (`ProductShowcaseSection.tsx`):** Smooth slide cross-fades triggered by the floating capsule tab bar and next/previous navigation (`showcaseAfterTab: "Keyboard-First Application Grid"`, `showcaseAfterNext: "Guided First-Boot Onboarding"`).
   - **Ecosystem Accordion (`ApplicationsSection.tsx`):** Single-open interactive switcher updating preview visuals (`activeAppTitle: "Giri Bridge"` verified).
   - **Engineering Comparison & Modals (`DevelopmentSection.tsx`, `Modal.tsx`):** Scale + opacity modal dialog with backdrop blur and Escape dismissal.
   - **FAQ Accordion (`ArchitectureSection.tsx`):** Smooth height & opacity disclosure (`faqBefore: "false"`, `faqAfter: "true"`, `faqPanelHeight: 88px` verified).
4. **Route Transitions (`App.tsx`):**
   - `<AnimatePresence mode="wait">` executes quick fade/vertical transitions between lazy-loaded routes without blocking navigation.

---

## 3. Reduced Motion Compliance

Tested under Playwright `reducedMotion: 'reduce'` emulation (`verification_results.json`):
- `reducedMotion.matches`: `true`
- `reducedMotion.invisibleSections`: `0` — every section, hero heading, card, and visual renders immediately visible at full opacity when motion is disabled at the OS/browser level.
