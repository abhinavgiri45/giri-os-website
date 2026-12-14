import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HEADER_CTA, PRIMARY_NAV_ITEMS } from '../data/navigation';
import { ThemeSwitcher } from './ThemeSwitcher';
import { GIRI_EASE, GIRI_SPRING, ScrollProgressBar } from './motion/MotionPrimitives';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const CHAPTERS = [
  { id: 'bento-highlights', label: 'Highlights' },
  { id: 'desktop', label: '1 · Giri Space Shell' },
  { id: 'showcase', label: '2 · Surface Showcase' },
  { id: 'applications', label: '3 · Application Ecosystem' },
  { id: 'development', label: '4 · Roadmap & Compare' },
  { id: 'architecture', label: '5 · Specs & FAQ' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [chapterMenuOpen, setChapterMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('home');
  const [activeChapterLabel, setActiveChapterLabel] = useState<string>('Highlights');
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const chapterDropdownRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const basePath = currentPath.split('#')[0] || '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      if (basePath === '/') {
        const navIds = ['home', 'features', 'desktop', 'applications', 'development', 'about'];
        const scrollMid = window.scrollY + 180;
        let currentNav = 'home';
        for (const id of navIds) {
          const targetId = id === 'features' ? 'bento-highlights' : id;
          const el = document.getElementById(targetId);
          if (el && el.offsetTop <= scrollMid) currentNav = id;
        }
        setActiveSectionId(currentNav);

        let matchedChapter = CHAPTERS[0].label;
        for (const ch of CHAPTERS) {
          const el = document.getElementById(ch.id);
          if (el && el.offsetTop <= scrollMid) matchedChapter = ch.label;
        }
        setActiveChapterLabel(matchedChapter);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [basePath]);

  useEffect(() => {
    if (!chapterMenuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (chapterDropdownRef.current && !chapterDropdownRef.current.contains(e.target as Node)) {
        setChapterMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onClickOutside);
    return () => window.removeEventListener('mousedown', onClickOutside);
  }, [chapterMenuOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setChapterMenuOpen(false);
    onNavigate(href);
  };

  const isActive = (href: string, sectionId?: string) => {
    if (basePath !== '/') return basePath === href;
    if (href === '/') return activeSectionId === 'home';
    return sectionId === activeSectionId;
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Global Product Bar (64px) */}
      <motion.header
        initial={reduceMotion ? false : { y: -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: GIRI_EASE }}
        className="w-full border-b border-giri-border bg-giri-bg/95 backdrop-blur-xl theme-transition"
      >
        <div className="giri-container">
          <div className="flex h-16 items-center justify-between gap-2 sm:gap-4">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              aria-label="Giri OS Home"
              className="group flex shrink-0 items-center gap-2.5 rounded-md py-1 pr-2"
            >
              <img
                src="/logo/giri-os-icon.png"
                alt=""
                width={30}
                height={30}
                className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-display text-lg font-bold tracking-tight text-giri-text">
                Giri <span className="text-giri-accentText">OS</span>
              </span>
            </a>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isActive(item.href, item.sectionId);
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href === '/#features' ? '/#bento-highlights' : item.href)}
                    className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      active ? 'text-giri-text' : 'text-giri-secondary hover:text-giri-text'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={GIRI_SPRING}
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-md bg-giri-surfaceSubtle"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
              <ThemeSwitcher layoutGroupId="header-theme-pill" />

              <a
                href={HEADER_CTA.href}
                onClick={(e) => handleNavClick(e, HEADER_CTA.href)}
                className="group hidden md:inline-flex giri-btn-primary !min-h-[38px] !px-4 !py-1.5 !text-xs sm:!text-sm"
              >
                <span>{HEADER_CTA.label}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-giri-border bg-giri-surface text-giri-text transition-colors hover:border-giri-borderStrong lg:hidden"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Insta360-Inspired Sticky Product Sub-Header on `/` */}
      {basePath === '/' && (
        <div
          className={`relative border-b border-giri-border backdrop-blur-xl transition-colors duration-200 ${
            scrolled ? 'bg-giri-glass' : 'bg-giri-bg/60'
          }`}
        >
          <div className="giri-container">
            <div className="flex h-12 sm:h-[52px] items-center justify-between gap-3">
              {/* Left Product Title (revealed crisply on scroll) */}
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`font-display text-sm sm:text-base font-semibold tracking-tight text-giri-text transition-opacity duration-200 ${
                    scrolled ? 'opacity-100' : 'opacity-70'
                  }`}
                >
                  Giri OS
                </span>
                <span className="hidden sm:inline font-mono text-[11px] text-giri-muted">
                  · 0.1 Genesis
                </span>
              </div>

              {/* Center Chapter Progress Dropdown */}
              <div ref={chapterDropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setChapterMenuOpen((p) => !p)}
                  aria-expanded={chapterMenuOpen}
                  aria-label="Jump to section chapter"
                  className="inline-flex min-h-[34px] items-center gap-2 rounded-md border border-giri-border bg-giri-surfaceSubtle px-3 py-1 text-xs font-medium text-giri-text transition-colors hover:border-giri-borderStrong"
                >
                  <span className="max-w-[140px] sm:max-w-none truncate">{activeChapterLabel}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-giri-muted transition-transform duration-200 ${
                      chapterMenuOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {chapterMenuOpen && (
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: GIRI_EASE }}
                      className="absolute left-1/2 top-full mt-2 w-60 -translate-x-1/2 rounded-xl border border-giri-borderStrong bg-giri-surface p-1.5 shadow-xl"
                    >
                      {CHAPTERS.map((ch) => (
                        <a
                          key={ch.id}
                          href={`/#${ch.id}`}
                          onClick={(e) => handleNavClick(e, `/#${ch.id}`)}
                          className={`block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                            activeChapterLabel === ch.label
                              ? 'bg-giri-surfaceSubtle text-giri-accentText'
                              : 'text-giri-secondary hover:bg-giri-surfaceSubtle hover:text-giri-text'
                          }`}
                        >
                          {ch.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Quick Sub-Links + Compact Action */}
              <div className="flex items-center gap-4">
                <nav aria-label="Product section shortcuts" className="hidden md:flex items-center gap-4 text-xs font-medium text-giri-secondary">
                  <a
                    href="/gallery"
                    onClick={(e) => handleNavClick(e, '/gallery')}
                    className="transition-colors hover:text-giri-text"
                  >
                    Gallery
                  </a>
                  <a
                    href="/#development"
                    onClick={(e) => handleNavClick(e, '/#development')}
                    className="transition-colors hover:text-giri-text"
                  >
                    Comparison
                  </a>
                  <a
                    href="/#architecture"
                    onClick={(e) => handleNavClick(e, '/#architecture')}
                    className="transition-colors hover:text-giri-text"
                  >
                    Specs
                  </a>
                </nav>

                <a
                  href="/downloads"
                  onClick={(e) => handleNavClick(e, '/downloads')}
                  className="inline-flex h-8 items-center justify-center rounded bg-giri-accent px-3 text-xs font-semibold text-white transition-colors hover:bg-giri-accentHover"
                >
                  Release Status
                </a>
              </div>
            </div>
          </div>
          <ScrollProgressBar />
        </div>
      )}

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: GIRI_EASE }}
            className="overflow-hidden border-t border-giri-border bg-giri-bg/98 backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="giri-container flex flex-col gap-1 py-5 pb-7"
            >
              {PRIMARY_NAV_ITEMS.map((item, idx) => {
                const active = isActive(item.href, item.sectionId);
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: idx * 0.03, ease: GIRI_EASE }}
                    onClick={(e) => handleNavClick(e, item.href === '/#features' ? '/#bento-highlights' : item.href)}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-4 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? 'bg-giri-surfaceSubtle text-giri-accentText'
                        : 'text-giri-secondary hover:bg-giri-surfaceSubtle hover:text-giri-text'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                  </motion.a>
                );
              })}

              <div className="mt-3 rounded-xl border border-giri-border bg-giri-surface p-3 space-y-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-giri-muted">
                  Appearance
                </p>
                <ThemeSwitcher
                  layoutGroupId="drawer-theme-pill"
                  showLabels
                  className="w-full"
                />
              </div>

              <div className="mt-4 border-t border-giri-border pt-4 flex flex-col gap-3">
                <a
                  href={HEADER_CTA.href}
                  onClick={(e) => handleNavClick(e, HEADER_CTA.href)}
                  className="giri-btn-primary w-full justify-center"
                >
                  <span>{HEADER_CTA.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/abhinavgiri45/giri-os"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="giri-btn-secondary w-full justify-center text-sm"
                >
                  Inspect OS Source on GitHub
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
