import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { GIRI_EASE } from '../motion/MotionPrimitives';

const HERO_LINE_1 = 'A new way to';
const HERO_LINE_2 = 'experience';
const HERO_LINE_3 = 'computing.';
const FULL_HERO_TEXT = `${HERO_LINE_1}\n${HERO_LINE_2}\n${HERO_LINE_3}`;

interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [typedCount, setTypedCount] = useState<number>(
    reduceMotion ? FULL_HERO_TEXT.length : 0
  );

  useEffect(() => {
    if (reduceMotion) {
      setTypedCount(FULL_HERO_TEXT.length);
      return;
    }

    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= FULL_HERO_TEXT.length) {
        window.clearInterval(timer);
      }
    }, 36);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const visibleText = FULL_HERO_TEXT.slice(0, typedCount);
  const [line1 = '', line2 = '', line3 = ''] = visibleText.split('\n');
  const isTypingDone = typedCount >= FULL_HERO_TEXT.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const stageScale = useTransform(scrollYProgress, [0, 0.5], [0.97, 1.015]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const stageClip = useTransform(
    scrollYProgress,
    [0, 0.38],
    ['inset(0px 10px 0px 10px round 18px)', 'inset(0px 0px 0px 0px round 14px)']
  );

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden border-b border-giri-border bg-giri-bg giri-hero-backdrop pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 theme-transition"
    >
      <div className="giri-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Asymmetric Editorial Lockup (Insta360 X6 Hero Geometry) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: GIRI_EASE }}
              className="flex items-center gap-2.5"
            >
              <span className="font-display text-lg font-semibold tracking-tight text-giri-text">
                Giri OS
              </span>
              <span className="rounded border border-giri-border bg-giri-surfaceSubtle px-2 py-0.5 font-mono text-[11px] font-medium text-giri-accentText">
                0.1 Genesis
              </span>
            </motion.div>

            <h1
              aria-label="A new way to experience computing."
              className="font-display text-[2.5rem] sm:text-[3.35rem] lg:text-[3.85rem] font-semibold tracking-[-0.025em] leading-[1.08] text-giri-text min-h-[3.24em]"
            >
              <span aria-hidden="true">
                <span>{line1}</span>
                {typedCount > HERO_LINE_1.length && <br />}
                <span>{line2}</span>
                {typedCount > HERO_LINE_1.length + 1 + HERO_LINE_2.length && <br />}
                <span className="text-giri-accentText">{line3}</span>
                {!reduceMotion && !isTypingDone && (
                  <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] bg-giri-accentText animate-pulse" />
                )}
              </span>
            </h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: GIRI_EASE }}
              className="giri-lead max-w-md"
            >
              An independent operating-system project built on Debian, with Giri Space
              as its desktop environment. The 0.1 Genesis live image boots in VirtualBox;
              installation and physical-hardware support still need validation.
            </motion.p>

            {/* Stacked Action Buttons Inspired by Insta360 X6 Hero */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: GIRI_EASE }}
              className="flex flex-col items-stretch sm:items-start gap-3 pt-1"
            >
              <a
                href="/#bento-highlights"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/#bento-highlights');
                }}
                className="group giri-btn-primary min-w-[200px] h-12"
              >
                <span>Explore Giri OS</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/#showcase"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/#showcase');
                }}
                className="group relative flex min-w-[200px] h-12 items-center justify-center gap-2.5 rounded-[6px] border border-giri-borderStrong bg-giri-surface px-4 text-sm sm:text-base font-medium text-giri-text transition-all duration-200 hover:border-giri-text hover:bg-giri-surfaceElevated hover:-translate-y-0.5"
              >
                <span className="h-6 w-9 shrink-0 overflow-hidden rounded-[4px] border border-giri-border bg-[#060913]">
                  <img
                    src="/wallpapers/giri-horizon.png"
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                <span>View OS Tour</span>
                <Play
                  className="h-3.5 w-3.5 fill-current text-giri-accentText transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://www.instagram.com/giri.os.official/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 px-1 text-sm font-medium text-giri-accentText hover:underline"
              >
                Follow @giri.os.official
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.48, ease: GIRI_EASE }}
              className="text-xs text-giri-muted"
            >
              Public ISO withheld during active stabilization.{' '}
              <a
                href="/downloads"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/downloads');
                }}
                className="font-medium text-giri-accentText underline-offset-4 hover:underline"
              >
                View blockers &amp; source access
              </a>
            </motion.p>
          </div>

          {/* Right Studio-Lit Flagship Product Stage */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.24, ease: GIRI_EASE }}
            style={
              reduceMotion
                ? undefined
                : {
                    scale: stageScale,
                    y: stageY,
                    clipPath: stageClip,
                  }
            }
            className="lg:col-span-7"
          >
            <div className="giri-glass-frame rounded-2xl p-2 sm:p-3">
              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-giri-borderStrong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-giri-borderStrong opacity-70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-giri-borderStrong opacity-45" />
                </div>
                <span className="truncate font-mono text-[11px] tracking-wider text-giri-muted">
                  Giri Space · VirtualBox UEFI live session · 25 Dec 2026
                </span>
                <span className="hidden sm:inline font-mono text-[11px] text-giri-accentText">
                  Debian 12 · x86_64
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-giri-border bg-black">
                <img
                  src="/images/evidence/giri-space-live-uefi.png"
                  alt="Giri Space desktop captured in a VirtualBox UEFI live session, showing the topbar, wallpaper and dock"
                  width={1280}
                  height={800}
                  fetchPriority="high"
                  className="block h-auto w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
