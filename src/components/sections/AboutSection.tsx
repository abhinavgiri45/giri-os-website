import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { RevealSection } from '../motion/MotionPrimitives';

interface AboutSectionProps {
  onNavigate: (path: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="about"
      className="border-b border-giri-border bg-giri-bg py-20 sm:py-28 theme-transition"
    >
      <div className="giri-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <RevealSection>
              <span className="giri-eyebrow">About Giri OS</span>
              <h2 className="giri-section-title mt-2">
                Engineered for user sovereignty, not ad ecosystems.
              </h2>

              <p className="giri-lead mt-4 max-w-2xl">
                Giri OS pairs a Debian foundation with a distinct desktop direction. The
                project publishes its source openly and documents what has been built,
                what remains under development, and what current VM testing has not verified.
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="group giri-btn-secondary"
                >
                  <span>Project Philosophy</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="/security"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/security');
                  }}
                  className="giri-btn-ghost"
                >
                  <span>Security &amp; Privacy</span>
                </a>
              </div>
            </RevealSection>
          </div>

          <div className="lg:col-span-5">
            <RevealSection delay={0.08}>
              <div className="giri-panel p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-4 border-b border-giri-border pb-5">
                  <img
                    src="/logo/giri-os-icon.png"
                    alt="Official Giri OS Emblem"
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 object-contain"
                  />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-giri-accentText">
                      Leadership
                    </p>
                    <h3 className="font-display text-xl font-bold text-giri-text">
                      Abhinav Giri
                    </h3>
                    <p className="text-sm text-giri-muted">
                      Founder &amp; Lead Architect, Giri OS
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-giri-secondary">
                  Responsible for Debian 12 distribution architecture, Giri Space shell
                  direction, GiriGlassKit component work, and transparent GitHub release
                  governance.
                </p>

                <a
                  href="https://github.com/abhinavgiri45/giri-os"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group giri-btn-secondary w-full justify-between !text-xs sm:!text-sm"
                >
                  <span>github.com/abhinavgiri45/giri-os</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-giri-accentText transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </RevealSection>
          </div>
        </div>

        {/* Closing Flagship Banner (Insta360 X6 sec-last repeat CTA vibe) */}
        <RevealSection delay={0.12} className="mt-20">
          <div className="overflow-hidden rounded-2xl border border-giri-borderStrong bg-giri-surface p-8 sm:p-14 text-center space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-giri-accentText">
              Giri OS · 0.1 Genesis
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-giri-text">
              A new way to experience computing.
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-giri-secondary">
              Inspect the source, read the current validation notes, or follow project updates through the official Instagram profile.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="/downloads"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/downloads');
                }}
                className="giri-btn-primary w-full sm:w-auto"
              >
                <span>Inspect Release Status</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/docs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/docs');
                }}
                className="giri-btn-secondary w-full sm:w-auto"
              >
                <span>Read Engineering Docs</span>
              </a>
              <a href="https://www.instagram.com/giri.os.official/" target="_blank" rel="noopener noreferrer" className="giri-btn-ghost">Follow @giri.os.official <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
