import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ClipRevealFrame,
  GIRI_EASE,
  GIRI_SPRING,
  RevealSection,
} from '../motion/MotionPrimitives';

interface DesktopExperienceSectionProps {
  onNavigate: (path: string) => void;
}

const CORE_STATS = [
  { figure: 'Debian 12', caption: 'Bookworm Upstream Foundation' },
  { figure: 'Linux 6.1', caption: 'Upstream LTS Kernel Series' },
  { figure: 'GPL-3.0', caption: 'Open Source License & Audit' },
];

export const DesktopExperienceSection: React.FC<DesktopExperienceSectionProps> = ({
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [wallpaperMode, setWallpaperMode] = useState<'dark' | 'light'>('dark');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxSlow = useTransform(scrollYProgress, [0, 1], [18, -22]);
  const parallaxFast = useTransform(scrollYProgress, [0, 1], [34, -34]);

  return (
    <section
      ref={sectionRef}
      id="desktop"
      className="overflow-hidden border-b border-giri-border bg-giri-bg py-20 sm:py-28 lg:py-32 theme-transition"
    >
      <div className="giri-container space-y-24 sm:space-y-28">
        {/* 1. Giant Chapter Statement + Full-Width Stage + 3-Column Stats Row (lead-image-quality + sec-sensor pattern) */}
        <div className="space-y-10 sm:space-y-12">
          <RevealSection className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.025em] leading-[1.08] text-giri-text">
              Pure Debian Discipline.{' '}
              <span className="text-giri-accentText">Crafted Desktop Calm.</span>
            </h2>
          </RevealSection>

          <motion.div style={reduceMotion ? undefined : { y: parallaxSlow }}>
            <ClipRevealFrame className="mx-auto max-w-[1120px]">
              <div className="overflow-hidden rounded-2xl border border-giri-borderStrong bg-black shadow-2xl">
                <img
                  src="/images/evidence/giri-space-live-uefi.png"
                  alt="Giri Space desktop captured in a VirtualBox UEFI live session"
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="block h-auto w-full object-cover"
                />
              </div>
            </ClipRevealFrame>
          </motion.div>

          <RevealSection className="mx-auto max-w-3xl text-center space-y-10">
            <p className="giri-lead">
              Giri Space combines a Python desktop shell with X11, Openbox window management
              and Picom compositing. This capture verifies a live VirtualBox session; broader
              hardware behavior and session security still need validation.
            </p>

            {/* 3-Column Stat Row */}
            <dl className="grid grid-cols-1 gap-6 border-t border-giri-border pt-8 sm:grid-cols-3">
              {CORE_STATS.map((stat) => (
                <div key={stat.figure} className="space-y-1">
                  <dt className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-giri-text">
                    {stat.figure}
                  </dt>
                  <dd className="text-xs sm:text-sm text-giri-muted">{stat.caption}</dd>
                </div>
              ))}
            </dl>
          </RevealSection>
        </div>

        {/* 2. Alternating Horizontal Split 1 (Text Left / Visual Right — preset-h-section) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <RevealSection className="lg:col-span-5 space-y-5">
            <span className="giri-eyebrow">GiriGlassKit · Visual Language</span>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-giri-text">
              Hardware-aware depth in both Dark &amp; Light backdrops.
            </h3>
            <p className="giri-lead">
              GiriGlassKit is a separate C++/Qt component project. Its source includes GLX blur
              and an XRender solid fallback; rendering and compositor behavior remain driver
              dependent and are not validated across GPUs.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex rounded-lg border border-giri-border bg-giri-surfaceSubtle p-1 text-xs font-medium">
                {(['dark', 'light'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setWallpaperMode(mode)}
                    className={`relative z-10 rounded-md px-3 py-1.5 capitalize transition-colors ${
                      wallpaperMode === mode ? 'text-giri-text' : 'text-giri-muted hover:text-giri-text'
                    }`}
                  >
                    {wallpaperMode === mode && (
                      <motion.span
                        layoutId="desktop-backdrop-pill"
                        transition={GIRI_SPRING}
                        className="absolute inset-0 -z-10 rounded-md bg-giri-surface shadow-sm"
                      />
                    )}
                    {mode} Backdrop
                  </button>
                ))}
              </div>
              <a
                href="/gallery"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/gallery');
                }}
                className="group giri-btn-ghost"
              >
                <span>Wallpapers</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </RevealSection>

          <motion.div
            style={reduceMotion ? undefined : { y: parallaxFast }}
            className="lg:col-span-7"
          >
            <ClipRevealFrame>
              <div className="overflow-hidden rounded-2xl border border-giri-borderStrong bg-giri-surfaceSubtle shadow-xl">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={wallpaperMode}
                      src={
                        wallpaperMode === 'dark'
                          ? '/wallpapers/giri-os-default-dark.png'
                          : '/wallpapers/giri-os-default-light.png'
                      }
                      alt={
                        wallpaperMode === 'dark'
                          ? 'Official Giri OS Default Dark wallpaper'
                          : 'Official Giri OS Default Light wallpaper'
                      }
                      initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.32, ease: GIRI_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </ClipRevealFrame>
          </motion.div>
        </div>

        {/* 3. Alternating Horizontal Split 2 (Visual Left / Text Right — preset-h-section reversed) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <ClipRevealFrame className="lg:col-span-7 order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-giri-borderStrong bg-black shadow-xl">
              <img
                src="/images/evidence/giri-files-live-bios.png"
                alt="Giri Files open in the Giri OS BIOS VirtualBox live session"
                width={1280}
                height={800}
                loading="lazy"
                className="block h-auto w-full object-cover"
              />
            </div>
          </ClipRevealFrame>

          <RevealSection className="lg:col-span-5 order-1 lg:order-2 space-y-5">
            <span className="giri-eyebrow">Window &amp; File Ergonomics</span>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-giri-text">
              Giri Files opened in the live VM.
            </h3>
            <p className="giri-lead">
              The captured file manager has mount-list clutter and a window sizing defect noted
              in the evidence report. Giri Terminal and Control Center do not have a verified
              application capture in the current VM evidence set.
            </p>
            <div className="pt-1">
              <a
                href="/features"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/features');
                }}
                className="group giri-btn-secondary"
              >
                <span>Inspect Full Subsystem Matrix</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
};
