import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HOME_FAQS } from '../../data/faqs';
import { GIRI_EASE, RevealSection } from '../motion/MotionPrimitives';

const SPEC_CATEGORIES = [
  {
    id: 'spec-core',
    label: 'System Core',
    rows: [
      { key: 'Base Distribution', value: 'Debian 12 Bookworm (amd64)' },
      { key: 'Kernel in M1.5 VM', value: 'Linux 6.1.0-59-amd64 (reported)' },
      { key: 'Boot evidence', value: 'BIOS and UEFI live boots observed in VirtualBox; physical hardware unverified' },
      { key: 'License', value: 'GNU General Public License v3.0 or later (GPL-3.0-or-later)' },
    ],
  },
  {
    id: 'spec-desktop',
    label: 'Desktop Shell',
    rows: [
      { key: 'Window Manager', value: 'Openbox (X11 Stacking Window Management)' },
      { key: 'Compositor', value: 'Picom on X11; effects depend on compositor and graphics behavior' },
      { key: 'Shell Components', value: 'Topbar and dock visible in the VM capture; other shell controls have separate validation status' },
      { key: 'Session security', value: 'Audit findings remain open; release is on hold' },
    ],
  },
  {
    id: 'spec-native',
    label: 'Native Phase 2',
    rows: [
      { key: 'Native projects', value: 'C and C++ components are present in the separate source tree' },
      { key: 'GiriGlassKit', value: 'C++/Qt component with GLX blur and XRender solid fallback paths in source' },
      { key: 'Validation', value: 'Selected native component CI tests exist; this does not verify the full OS session' },
      { key: 'ISO integration', value: 'Native components are not established as integrated into the tested image' },
    ],
  },
  {
    id: 'spec-ecosystems',
    label: 'Compatibility & Store',
    rows: [
      { key: 'Giri Store', value: 'Catalog and package backend code; end-to-end install not verified' },
      { key: 'Giri Bridge', value: 'Wine prefix tooling in source; compatibility not broadly validated' },
      { key: 'Giri Mobile', value: 'Android package/input tooling in source; runtime not verified' },
    ],
  },
];

export const ArchitectureSection: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const [activeSpecId, setActiveSpecId] = useState<string>('spec-core');
  const [openFaqId, setOpenFaqId] = useState<string | null>(HOME_FAQS[0]?.id ?? null);
  const reduceMotion = useReducedMotion();

  const jumpToSpec = (id: string) => {
    setActiveSpecId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="architecture"
      className="border-b border-giri-border bg-giri-bgSecondary py-20 sm:py-28 lg:py-32 theme-transition"
    >
      {/* Insta360 X6 sec-specs Pattern: 1200px Container, Sticky Left Sidebar + 2px Active Bar, Ruled Right Rows */}
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <RevealSection className="mb-12 sm:mb-16">
          <span className="giri-eyebrow">5 · Technical Specifications &amp; FAQ</span>
          <h2 className="giri-section-title mt-3">Specifications</h2>
        </RevealSection>

        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
          {/* Sticky Left Category Anchor Rail (Insta360 X6 spec-sidebar) */}
          <aside className="hidden lg:block w-52 shrink-0">
            <nav
              aria-label="Specification categories"
              className="sticky top-32 flex flex-col gap-4"
            >
              {[
                ...SPEC_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
                { id: 'faq', label: 'FAQ' },
              ].map((item) => {
                const isActive = activeSpecId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToSpec(item.id)}
                    className={`flex items-center gap-3 text-left text-sm font-medium transition-colors ${
                      isActive ? 'text-giri-text font-semibold' : 'text-giri-muted hover:text-giri-text'
                    }`}
                  >
                    <span
                      className={`h-3 w-[2px] rounded-full transition-opacity duration-200 ${
                        isActive ? 'bg-giri-accentText opacity-100' : 'opacity-0'
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <div className="mt-6 border-t border-giri-border pt-5">
                <a
                  href="/developers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/developers');
                  }}
                  className="font-mono text-xs text-giri-accentText hover:underline underline-offset-4"
                >
                  Open Developer Docs →
                </a>
              </div>
            </nav>
          </aside>

          {/* Right Specifications Table + Integrated Accessible FAQ */}
          <div className="flex-1 space-y-16">
            {SPEC_CATEGORIES.map((category) => (
              <div key={category.id} id={category.id} className="scroll-mt-32">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-giri-text pb-4 border-b border-giri-borderStrong">
                  {category.label}
                </h3>
                <dl className="divide-y divide-giri-border">
                  {category.rows.map((row) => (
                    <div
                      key={row.key}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                    >
                      <dt className="sm:col-span-4 text-sm font-semibold text-giri-text">
                        {row.key}
                      </dt>
                      <dd className="sm:col-span-8 text-sm text-giri-secondary leading-relaxed">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}

            {/* Frequently Asked Questions Integrated into Specs Column */}
            <div id="faq" className="scroll-mt-32 pt-4">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-giri-text pb-4 border-b border-giri-borderStrong">
                Frequently Asked Questions
              </h3>

              <div className="divide-y divide-giri-border border-b border-giri-border">
                {HOME_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  const buttonId = `faq-btn-${faq.id}`;
                  const panelId = `faq-panel-${faq.id}`;

                  return (
                    <div key={faq.id}>
                      <h4>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqId((p) => (p === faq.id ? null : faq.id))}
                          className="group flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left"
                        >
                          <span className="font-display text-sm sm:text-base font-semibold text-giri-text transition-colors group-hover:text-giri-accentText">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-giri-muted transition-transform duration-300 ease-editorial ${
                              isOpen ? 'rotate-180 text-giri-accentText' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h4>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.26, ease: GIRI_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pb-5 pr-6 text-sm leading-relaxed text-giri-secondary">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
