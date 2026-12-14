import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GIRI_EASE, RevealSection } from '../motion/MotionPrimitives';

interface FlagshipBentoSectionProps {
  onNavigate: (path: string) => void;
}

export const FlagshipBentoSection: React.FC<FlagshipBentoSectionProps> = ({ onNavigate }) => {
  const reduceMotion = useReducedMotion();

  const cardMotion = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.14 },
          transition: { duration: 0.58, delay, ease: GIRI_EASE },
          whileHover: { y: -3, transition: { duration: 0.22, ease: GIRI_EASE } },
        };

  return (
    <section
      id="bento-highlights"
      className="border-b border-giri-border bg-giri-bg py-20 sm:py-24 lg:py-28 theme-transition"
    >
      <div className="giri-bento-wrap">
        <RevealSection className="text-center mb-10 sm:mb-12">
          <h2 className="giri-section-title">Flagship Debian Desktop Architecture</h2>
          <p className="giri-lead mx-auto mt-3 max-w-2xl">
            Every system surface engineered for visual clarity — built atop Debian GNU/Linux
            with transparent maturity labeling.
          </p>
        </RevealSection>

        {/* 4-Row Insta360 X6 Bento Geometry (960px Container, 16px Gap & Radius) */}
        <div className="flex flex-col gap-4">
          {/* Row 1: Wide Feature Card + Typographic Highlight Card */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <motion.a
              href="/#desktop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#desktop');
              }}
              {...cardMotion(0.02)}
              className="group relative flex h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-giri-border bg-giri-surfaceSubtle md:col-span-8"
            >
              <div className="relative z-10 px-6 pt-5 text-center">
                <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-giri-text">
                  Giri Space Desktop Shell
                </h3>
                <p className="mt-1 font-mono text-xs text-giri-muted">
                  Openbox · Picom · Python/GTK Panels · Stabilization
                </p>
              </div>
              <div className="relative mx-auto mt-3 w-[90%] flex-1 overflow-hidden rounded-t-xl border border-b-0 border-giri-border bg-black">
                <img
                  src="/screenshots/os/giri-space-overview.webp"
                  alt="Giri Space desktop overview showing status bar and floating dock"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                />
              </div>
            </motion.a>

            <motion.a
              href="/#architecture"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#architecture');
              }}
              {...cardMotion(0.08)}
              className="group flex h-[270px] flex-col items-center justify-center rounded-2xl border border-giri-border bg-giri-surfaceSubtle p-6 text-center md:col-span-4"
            >
              <div className="space-y-1.5 font-display text-2xl sm:text-[1.65rem] font-semibold tracking-tight leading-tight">
                <span className="block text-giri-text">Debian 12</span>
                <span className="block text-giri-accentText">Linux 6.1 LTS</span>
                <span className="block text-giri-secondary">GPL-3.0 Open</span>
              </div>
              <span className="mt-4 font-mono text-xs text-giri-muted group-hover:text-giri-accentText transition-colors">
                Verified upstream kernel base →
              </span>
            </motion.a>
          </div>

          {/* Row 2: Dual 50% / 50% Visual Feature Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <motion.a
              href="/#showcase"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#showcase');
              }}
              {...cardMotion(0.06)}
              className="group flex h-[236px] flex-col justify-between overflow-hidden rounded-2xl border border-giri-border bg-giri-surfaceSubtle"
            >
              <div className="px-6 pt-5 text-center">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-giri-text">
                  Keyboard-First App Launcher
                </h3>
              </div>
              <div className="mx-auto mt-3 w-[88%] flex-1 overflow-hidden rounded-t-xl border border-b-0 border-giri-border bg-black">
                <img
                  src="/screenshots/os/giri-launcher.webp"
                  alt="Giri Launcher overlay with application categories and workspace controls"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                />
              </div>
            </motion.a>

            <motion.a
              href="/#showcase"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#showcase');
              }}
              {...cardMotion(0.12)}
              className="group flex h-[236px] flex-col justify-between overflow-hidden rounded-2xl border border-giri-border bg-giri-surfaceSubtle"
            >
              <div className="px-6 pt-5 text-center">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-giri-text">
                  Quick Settings &amp; PipeWire Audio
                </h3>
              </div>
              <div className="mx-auto mt-3 w-[88%] flex-1 overflow-hidden rounded-t-xl border border-b-0 border-giri-border bg-black">
                <img
                  src="/screenshots/os/giri-quick-settings.webp"
                  alt="Giri Quick Settings flyout control panel"
                  loading="lazy"
                  className="h-full w-full object-cover object-right-top transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                />
              </div>
            </motion.a>
          </div>

          {/* Row 3: Dual 50% / 50% Application & Files Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <motion.a
              href="/products/giri-store"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/products/giri-store');
              }}
              {...cardMotion(0.08)}
              className="group flex h-[236px] flex-col justify-between overflow-hidden rounded-2xl border border-giri-border bg-giri-surfaceSubtle"
            >
              <div className="px-6 pt-5 text-center">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-giri-text">
                  Unified Giri Store (APT &amp; Flatpak)
                </h3>
              </div>
              <div className="mx-auto mt-3 w-[88%] flex-1 overflow-hidden rounded-t-xl border border-b-0 border-giri-border bg-black">
                <img
                  src="/screenshots/os/giri-store.webp"
                  alt="Giri Store application catalog UI"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                />
              </div>
            </motion.a>

            <motion.a
              href="/features"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/features');
              }}
              {...cardMotion(0.14)}
              className="group flex h-[236px] flex-col justify-between overflow-hidden rounded-2xl border border-giri-border bg-giri-surfaceSubtle"
            >
              <div className="px-6 pt-5 text-center">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-giri-text">
                  Focused Openbox Windows &amp; Giri Files
                </h3>
              </div>
              <div className="mx-auto mt-3 w-[88%] flex-1 overflow-hidden rounded-t-xl border border-b-0 border-giri-border bg-black">
                <img
                  src="/screenshots/os/giri-desktop-windows.webp"
                  alt="Openbox desktop showing terminal system readout beside Giri Files"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                />
              </div>
            </motion.a>
          </div>

          {/* Row 4: Three Equal Compact Engineering Pillar Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <motion.a
              href="/#architecture"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#architecture');
              }}
              {...cardMotion(0.06)}
              className="group flex h-[220px] flex-col justify-between rounded-2xl border border-giri-border bg-giri-surfaceSubtle p-6 text-center"
            >
              <h3 className="font-display text-lg font-semibold text-giri-text">
                Giri GlassKit &amp; C17 Core
              </h3>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-giri-accentText">
                  Phase 2 Native (Not in ISO)
                </p>
                <p className="text-xs text-giri-muted">
                  Standalone C17 (libgirihw, libgirisys) and C++20/Qt 6 engine with CTest coverage.
                </p>
              </div>
              <span className="font-mono text-[11px] text-giri-muted group-hover:text-giri-text transition-colors">
                CMake · native/
              </span>
            </motion.a>

            <motion.a
              href="/products/giri-bridge"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/products/giri-bridge');
              }}
              {...cardMotion(0.11)}
              className="group flex h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-giri-border bg-giri-surfaceSubtle"
            >
              <div className="px-5 pt-5 text-center">
                <h3 className="font-display text-lg font-semibold text-giri-text">
                  Giri Bridge (Experimental)
                </h3>
              </div>
              <div className="mx-auto mt-2 w-[84%] flex-1 overflow-hidden rounded-t-xl border border-b-0 border-giri-border bg-black">
                <img
                  src="/screenshots/os/giri-bridge.webp"
                  alt="Giri Bridge experimental Wine prefix manager UI"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                />
              </div>
            </motion.a>

            <motion.a
              href="/security"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/security');
              }}
              {...cardMotion(0.16)}
              className="group flex h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-giri-border bg-giri-surfaceSubtle"
            >
              <div className="px-5 pt-5 text-center">
                <h3 className="font-display text-lg font-semibold text-giri-text">
                  PAM Lock &amp; Zero Telemetry
                </h3>
              </div>
              <div className="mx-auto mt-2 w-[84%] flex-1 overflow-hidden rounded-t-xl border border-b-0 border-giri-border bg-black">
                <img
                  src="/screenshots/os/giri-lock-screen.webp"
                  alt="Giri OS PAM screen lock displaying official emblem"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                />
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};
