import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RevealSection } from '../components/motion/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Project Vision & Identity"
        title="About Giri OS"
        description="Why an independently engineered Debian-based desktop operating system matters — and the architectural standards guiding its development."
        badgeText="A new way to experience computing."
        badgeTone="cyan"
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <div className="giri-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <RevealSection className="lg:col-span-7 space-y-6 text-base leading-[1.75] text-giri-secondary">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-giri-text">
              Philosophy &amp; Purpose
            </h2>
            <p>
              Personal computing should feel fast, quiet, legible, and wholly under the
              user&apos;s control. Mainstream desktop operating systems increasingly trade away
              clarity in favor of forced cloud accounts, background telemetry, and intrusive
              promotional clutter.
            </p>
            <p>
              Giri OS addresses this cleanly: pairing the proven package foundation and
              security cadence of <strong className="text-giri-text">Debian 12 Bookworm</strong>{' '}
              (running the upstream Linux 6.1 LTS kernel) with a cohesive desktop experience
              built around Giri Space and Giri GlassKit.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-giri-text pt-4">
              Technical Direction &amp; Honesty
            </h2>
            <p>
              Today&apos;s live-build ISO pipeline targets modular Python/GTK shell utilities
              running over Openbox and Picom on X11 while stabilizing 0.1 Genesis. In parallel,
              Phase 2 native development in{' '}
              <code className="rounded border border-giri-border bg-giri-surfaceSubtle px-1.5 py-0.5 font-mono text-xs text-giri-accentText">
                native/
              </code>{' '}
              builds compiled C17 system libraries (libgirihw, libgirisys) and C++20/Qt 6
              GlassKit components with automated tests ahead of future packaging into the OS image.
            </p>
            <p>
              All core operating system scripts and native libraries are published under{' '}
              <strong className="text-giri-text">GPL-3.0-or-later</strong>, guaranteeing open
              verification and community contribution rights.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href="/roadmap"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/roadmap');
                }}
                className="group giri-btn-primary"
              >
                <span>View Development Roadmap</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="/developers"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/developers');
                }}
                className="giri-btn-secondary"
              >
                <span>Developer Portal</span>
              </a>
            </div>
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-5">
            <aside>
              <div className="giri-panel-interactive p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-4 border-b border-giri-border pb-5">
                  <img
                    src="/logo/giri-os-icon.png"
                    alt="Giri OS Logo"
                    width={48}
                    height={48}
                    className="h-12 w-12 object-contain"
                  />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-giri-accentText">
                      Founder &amp; Leadership
                    </p>
                    <h2 className="font-display text-xl font-bold text-giri-text">
                      Abhinav Giri
                    </h2>
                    <p className="text-sm text-giri-muted">Founder &amp; Lead Architect</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-giri-secondary">
                  Responsible for the architectural direction of Giri OS, visual identity tokens,
                  Debian live-build integration, and open-source stewardship.
                </p>

                <a
                  href="https://github.com/abhinavgiri45/giri-os"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group giri-btn-secondary w-full justify-between text-xs"
                >
                  <span>github.com/abhinavgiri45/giri-os</span>
                  <ArrowUpRight className="h-4 w-4 text-giri-accentText transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </RevealSection>
        </div>
      </section>
    </div>
  );
};
