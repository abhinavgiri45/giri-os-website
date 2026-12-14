import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ECOSYSTEM_PRODUCTS } from '../../data/ecosystems';
import { StatusBadge } from '../StatusBadge';
import { ClipRevealFrame, GIRI_EASE, RevealSection } from '../motion/MotionPrimitives';

interface ApplicationsSectionProps {
  onNavigate: (path: string) => void;
}

export const ApplicationsSection: React.FC<ApplicationsSectionProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState<'giri-store' | 'giri-bridge' | 'giri-mobile'>('giri-store');
  const active = ECOSYSTEM_PRODUCTS.find((p) => p.id === selectedId) || ECOSYSTEM_PRODUCTS[0];
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="applications"
      className="border-b border-giri-border bg-giri-bgSecondary py-20 sm:py-28 lg:py-32 theme-transition"
    >
      <div className="giri-container">
        {/* Insta360 X6 sec-connect pattern: Left Framed Media + Right Title & 3-Row Exclusive Accordion */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ClipRevealFrame>
              <div className="overflow-hidden rounded-2xl border border-giri-borderStrong bg-black shadow-2xl">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={active.id}
                    src={active.screenshot}
                    alt={active.screenshotAlt}
                    width={1100}
                    height={740}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.3, ease: GIRI_EASE }}
                    className="block h-auto w-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </ClipRevealFrame>
          </div>

          <RevealSection className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="giri-eyebrow">3 · Application Ecosystem</span>
              <h2 className="giri-section-title">
                Native Linux apps first. Compatibility layers clearly scoped.
              </h2>
            </div>

            {/* 3-Row Exclusive Accordion List */}
            <div className="divide-y divide-giri-border rounded-2xl border border-giri-border bg-giri-surface">
              {ECOSYSTEM_PRODUCTS.map((item) => {
                const isOpen = item.id === selectedId;
                return (
                  <div key={item.id} className="overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setSelectedId(item.id)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-giri-surfaceSubtle/60"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-lg font-semibold text-giri-text">
                          {item.name}
                        </h3>
                        <StatusBadge tone={item.statusTone} text={item.status} />
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-giri-muted transition-transform duration-300 ease-editorial ${
                          isOpen ? 'rotate-180 text-giri-accentText' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: GIRI_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 space-y-3.5 text-sm">
                            <p className="text-giri-secondary leading-relaxed">
                              {item.description}
                            </p>

                            <ul className="space-y-1.5">
                              {item.capabilities.map((cap) => (
                                <li key={cap} className="flex items-start gap-2 text-giri-secondary">
                                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-giri-accentText" aria-hidden="true" />
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>

                            <p className="rounded-lg border border-giri-border bg-giri-surfaceSubtle px-3 py-2 text-xs text-giri-muted">
                              <strong className="text-giri-text">Current Boundary: </strong>
                              {item.boundaries[0]}
                            </p>

                            <div className="pt-1 flex flex-wrap gap-3">
                              <a
                                href={item.route}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate(item.route);
                                }}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-giri-accentText hover:underline underline-offset-4"
                              >
                                <span>Inspect {item.name} Details</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <a
              href="/features/application-ecosystem"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/features/application-ecosystem');
              }}
              className="group giri-btn-secondary"
            >
              <span>Explore Full Ecosystem Page</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </RevealSection>
        </div>
      </div>
    </section>
  );
};
