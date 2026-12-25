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
    title: 'Giri Space live desktop',
    category: 'Desktop Shell',
    repoSource: 'VirtualBox UEFI live session',
    image: '/images/evidence/giri-space-live-uefi.png',
    alt: 'Giri Space desktop captured in a VirtualBox UEFI live session',
    caption: 'Live desktop capture · VirtualBox UEFI · 25 December 2026 · 1280 × 800.',
  },
  {
    id: 'giri-files',
    tabLabel: 'Giri Files',
    title: 'Giri Files in the live session',
    category: 'Application · VM Capture',
    repoSource: 'VirtualBox BIOS live session',
    image: '/images/evidence/giri-files-live-bios.png',
    alt: 'Giri Files open in the Giri OS BIOS VirtualBox live session',
    caption: 'The evidence report notes mount-list clutter and a window sizing defect.',
  },
  {
    id: 'installer',
    tabLabel: 'Calamares',
    title: 'Installer welcome screen',
    category: 'Installer · VM Capture',
    repoSource: 'VirtualBox BIOS live session',
    image: '/images/evidence/calamares-live-bios-welcome.png',
    alt: 'Calamares welcome screen in a Giri OS BIOS VirtualBox live session',
    caption: 'Installation did not complete: the VM did not meet the installer RAM threshold.',
  },
  {
    id: 'glasskit',
    tabLabel: 'GiriGlassKit test',
    title: 'GiriGlassKit component test',
    category: 'Native Component · CI',
    repoSource: 'Debian 12 Xvfb/GLX component test',
    image: '/images/evidence/giri-glasskit-xvfb-validation.png',
    alt: 'GiriGlassKit visual test window showing surface levels and compositor information',
    caption: 'Controlled component test, not a screenshot of a booted Giri OS image.',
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
            Evidence from the current development build.
          </h2>
          <p className="giri-lead mx-auto max-w-2xl">
            These captures show a VirtualBox live desktop, Giri Files, the installer welcome
            screen and a separate GiriGlassKit CI test. They do not imply a completed install
            or validated apps beyond the evidence shown.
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
