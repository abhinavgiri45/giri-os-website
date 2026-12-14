import React, { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Modal } from '../Modal';
import {
  ClipRevealFrame,
  GIRI_EASE,
  GIRI_SPRING,
  RevealSection,
} from '../motion/MotionPrimitives';

interface ProductShowcaseSectionProps {
  onNavigate: (path: string) => void;
}

interface ShowcaseSlide {
  id: string;
  tabLabel: string;
  title: string;
  category: string;
  repoSource: string;
  image: string;
  alt: string;
  caption: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'space-desktop',
    tabLabel: 'Giri Space',
    title: 'Minimal Desktop & Horizon Calm',
    category: 'Desktop Shell',
    repoSource: 'desktop/giri-space/',
    image: '/screenshots/os/giri-space-desktop.webp',
    alt: 'Giri Space desktop showing top panel, centered clock over Horizon wallpaper, and bottom floating dock',
    caption:
      'A single top telemetry panel, centered desktop clock over Giri Horizon, and an uncluttered floating dock.',
  },
  {
    id: 'quick-settings',
    tabLabel: 'Quick Settings',
    title: 'Unified System Control Flyout',
    category: 'Control Center',
    repoSource: 'desktop/giri-space/control_center.py',
    image: '/screenshots/os/giri-quick-settings.webp',
    alt: 'Giri Quick Settings popover showing network, PipeWire audio volume, brightness, Night Light, and profile toggles',
    caption:
      'Instant network, PipeWire volume, brightness, Night Light warmth, and power profile controls in one flyout.',
  },
  {
    id: 'launcher',
    tabLabel: 'App Launcher',
    title: 'Keyboard-First Application Grid',
    category: 'App Navigation',
    repoSource: 'desktop/giri-space/launcher/',
    image: '/screenshots/os/giri-launcher.webp',
    alt: 'Giri Launcher overlay open with categorized Linux apps, search bar, and workspace pills',
    caption:
      'Instant application search across FreeDesktop categories with virtual workspace selectors and session controls.',
  },
  {
    id: 'calendar',
    tabLabel: 'Clock & Calendar',
    title: 'Focused Time & Schedule Popover',
    category: 'Panel Utility',
    repoSource: 'desktop/giri-space/',
    image: '/screenshots/os/giri-calendar.webp',
    alt: 'Giri Space minimalist clock and calendar flyout popover',
    caption:
      'Compact top-bar calendar popover harmonized cleanly with dark session surfaces.',
  },
  {
    id: 'installer',
    tabLabel: 'Live Installer',
    title: 'Guided First-Boot Onboarding',
    category: 'Setup & Calamares',
    repoSource: 'installer/giri-installer/',
    image: '/screenshots/os/giri-installer.webp',
    alt: 'Giri OS graphical live installer welcome flow',
    caption:
      'Guided installer welcome experience currently undergoing live-build partition stabilization before public ISO.',
  },
  {
    id: 'lock-screen',
    tabLabel: 'Lock Screen',
    title: 'PAM-Authenticated Screen Lock',
    category: 'Security',
    repoSource: 'desktop/giri-space/shell/giri_lock.py',
    image: '/screenshots/os/giri-lock-screen.webp',
    alt: 'Giri OS lock screen displaying the official aerodynamic gradient G emblem',
    caption:
      'PAM authentication centering the official aerodynamic gradient G emblem across sleep and resume transitions.',
  },
];

export const ProductShowcaseSection: React.FC<ProductShowcaseSectionProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const activeSlide = SHOWCASE_SLIDES[activeIndex];

  return (
    <section
      id="showcase"
      className="border-b border-giri-border bg-giri-bgSecondary py-20 sm:py-28 lg:py-32 theme-transition"
    >
      <div className="giri-container">
        <RevealSection className="mx-auto max-w-3xl text-center space-y-4">
          <h2 className="giri-section-title">
            Easy from first boot.
          </h2>
          <p className="giri-lead mx-auto max-w-2xl">
            Navigate real Giri Space interfaces — captured directly from repository
            builds without synthetic templates or mocked dashboards.
          </p>
        </RevealSection>

        {/* Large Centered Frame + Floating Pill Bar Overlapping Bottom Edge (Insta360 X6 sec-shortcuts pattern) */}
        <div className="mx-auto mt-10 sm:mt-12 max-w-[1040px]">
          <ClipRevealFrame>
            <div className="relative overflow-hidden rounded-2xl border border-giri-borderStrong bg-black shadow-2xl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={activeSlide.id}
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  width={1366}
                  height={768}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.3, ease: GIRI_EASE }}
                  className="block max-h-[580px] w-full object-contain bg-black"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Inspect ${activeSlide.title} full size`}
                className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:border-sky-400"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </ClipRevealFrame>

          {/* Centered Floating Capsule Tab Bar */}
          <div className="relative z-20 -mt-5 flex justify-center px-2">
            <div
              role="tablist"
              aria-label="Giri OS showcase views"
              className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-giri-borderStrong bg-giri-surface/95 p-1.5 shadow-xl backdrop-blur-xl"
            >
              {SHOWCASE_SLIDES.map((slide, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    id={`tab-${slide.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${slide.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative z-10 shrink-0 min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-200 ${
                      selected ? 'text-white' : 'text-giri-secondary hover:text-giri-text'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="showcase-capsule-pill"
                        transition={GIRI_SPRING}
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-lg bg-giri-accent shadow-sm"
                      />
                    )}
                    {slide.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Caption & Gallery Action */}
          <div
            id={`panel-${activeSlide.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeSlide.id}`}
            className="mt-6 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide.id}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: GIRI_EASE }}
                className="space-y-1"
              >
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start font-mono text-xs text-giri-muted">
                  <span className="text-giri-accentText font-semibold">{activeSlide.category}</span>
                  <span aria-hidden="true">/</span>
                  <span>{activeSlide.repoSource}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-giri-text">
                  {activeSlide.title}
                </h3>
                <p className="max-w-2xl text-sm text-giri-secondary">{activeSlide.caption}</p>
              </motion.div>
            </AnimatePresence>

            <a
              href="/gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/gallery');
              }}
              className="group giri-btn-secondary shrink-0 !text-xs sm:!text-sm"
            >
              <span>Browse Full Gallery</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      <Modal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={activeSlide.title}
      >
        <img
          src={activeSlide.image}
          alt={activeSlide.alt}
          className="w-full rounded-lg border border-giri-border bg-black"
        />
        <p className="mt-3 text-sm text-giri-secondary">{activeSlide.caption}</p>
      </Modal>
    </section>
  );
};
