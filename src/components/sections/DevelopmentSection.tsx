import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, Plus, Terminal } from 'lucide-react';
import { Modal } from '../Modal';
import { StatusBadge } from '../StatusBadge';
import { RevealSection, StaggerGrid, StaggerItem } from '../motion/MotionPrimitives';

interface DevelopmentSectionProps {
  onNavigate: (path: string) => void;
}

interface PillarCardData {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image?: string;
  modalTitle: string;
  modalBody: string[];
  actionLabel: string;
  actionPath: string;
}

const PILLAR_CARDS: PillarCardData[] = [
  {
    id: 'stabilization',
    tag: 'M1.5 VM evidence',
    title: 'Live boot observed.',
    subtitle: 'BIOS and UEFI live sessions were observed in VirtualBox; installation and physical hardware were not verified.',
    modalTitle: 'Observed M1.5 validation',
    modalBody: ['Debian 12 live sessions booted in VirtualBox under BIOS and UEFI.', 'Giri Files opened; layout defects were recorded.', 'Calamares opened, but installation stopped at the RAM check.', 'No public ISO or published checksum is available from this evidence.'],
    actionLabel: 'Inspect Release Status',
    actionPath: '/downloads',
  },
  {
    id: 'roadmap-progress',
    tag: 'Open validation work',
    title: 'Release remains on hold.',
    subtitle: 'Installer, session-security, application and physical-hardware checks remain open.',
    modalTitle: 'Current open work',
    modalBody: ['Resolve live-session sudoers cleanup and account-switching findings.', 'Investigate Control Center startup delay and Giri Files layout defects.', 'Complete disk installation, first boot, account and persistence checks.', 'Run physical-hardware acceptance before publishing a supported-device matrix.'],
    actionLabel: 'View Full Roadmap',
    actionPath: '/roadmap',
  },
  {
    id: 'source-audits',
    tag: 'Source status',
    title: 'More than one implementation layer.',
    subtitle: 'The shell and utilities include Python; native C/C++ projects have separate validation.',
    modalTitle: 'Source and validation scope',
    modalBody: ['The current live session uses Debian, X11, Openbox, Picom and Python shell components.', 'C and C++ projects, including GiriGlassKit, exist in the source tree.', 'The component CI visual test is not an installed-system validation.', 'Project privacy intent is documented; no independent zero-telemetry audit is claimed.'],
    actionLabel: 'Developer Build Guide',
    actionPath: '/developers',
  },
];

const COMPARE_ROWS = [
  {
    label: 'Foundation',
    leftVal: 'Debian 12 Bookworm + Linux 6.1.0-59-amd64 reported',
    rightVal: 'Separate native C/C++ component projects',
  },
  {
    label: 'Interface Engine',
    leftVal: 'X11 + Openbox + Picom + Python shell components',
    rightVal: 'GiriGlassKit C++/Qt project; runtime integration not established',
  },
  {
    label: 'System APIs',
    leftVal: 'Debian user-space services and session tools',
    rightVal: 'Native C/C++ source; component tests only',
  },
  {
    label: 'Verification',
    leftVal: 'BIOS and UEFI live boots observed in VirtualBox',
    rightVal: 'Selected native component CI tests',
  },
  {
    label: 'Current Availability',
    leftVal: 'Development image; no public ISO',
    rightVal: 'Separate source projects; integration status varies',
  },
];

export const DevelopmentSection: React.FC<DevelopmentSectionProps> = ({ onNavigate }) => {
  const [activePillar, setActivePillar] = useState<PillarCardData | null>(null);

  return (
    <section
      id="development"
      className="border-b border-giri-border bg-giri-bg py-20 sm:py-28 lg:py-32 theme-transition"
    >
      <div className="giri-container space-y-24 sm:space-y-28">
        {/* Part 1: Insta360 X6 sec-verticals 3-Column Rounded + Modal Cards */}
        <div>
          <RevealSection className="mx-auto max-w-2xl text-center mb-12 space-y-3">
            <span className="giri-eyebrow">4 · Engineering &amp; Maturity</span>
            <h2 className="giri-section-title">Built for transparent engineering.</h2>
            <p className="giri-lead">
              Select any card to inspect real milestone checklists, blockers, or audit workflows — never invented completion percentages.
            </p>
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PILLAR_CARDS.map((card) => (
              <StaggerItem key={card.id}>
                <div className="group relative flex h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-giri-border bg-giri-surfaceSubtle p-6 transition-all duration-300">
                  {card.image && (
                    <img
                      src={card.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 dark:opacity-30 transition-transform duration-500 ease-editorial group-hover:scale-105"
                    />
                  )}
                  <div className="relative z-10 space-y-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-giri-accentText">
                      {card.tag}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-giri-text leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-sm text-giri-secondary leading-relaxed">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between pt-4">
                    <a
                      href={card.actionPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(card.actionPath);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-giri-accentText hover:underline underline-offset-4"
                    >
                      <span>{card.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setActivePillar(card)}
                      aria-label={`Inspect ${card.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-giri-borderStrong bg-giri-surface text-giri-text shadow-sm transition-transform duration-200 hover:scale-110 hover:border-giri-accentText"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Part 2: Insta360 X6 sec-compare Side-by-Side Comparison Architecture */}
        <RevealSection className="mx-auto max-w-4xl">
          <div className="text-center mb-12 space-y-3">
            <h2 className="giri-section-title">Genesis 0.1 vs. Phase 2 Native Stack</h2>
            <p className="giri-lead">
              Understanding clearly what targets the bootable Debian 12 live ISO versus standalone C17 &amp; Qt 6 engineering.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-giri-border bg-giri-surface p-6 sm:p-10">
            {/* Header Row */}
            <div className="grid grid-cols-2 gap-6 border-b border-giri-border pb-8 text-center">
              <div className="space-y-3">
                <span className="font-mono text-xs text-giri-accentText">Live ISO Target</span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-giri-text">
                  Giri OS 0.1
                </h3>
                <div className="flex justify-center">
                  <a
                    href="/downloads"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/downloads');
                    }}
                    className="giri-btn-primary !min-h-[38px] !px-4 !text-xs sm:!text-sm"
                  >
                    Release Status
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                <span className="font-mono text-xs text-giri-muted">Standalone Workspace</span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-giri-text">
                  Native Phase 2
                </h3>
                <div className="flex justify-center">
                  <a
                    href="/developers"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/developers');
                    }}
                    className="giri-btn-secondary !min-h-[38px] !px-4 !text-xs sm:!text-sm"
                  >
                    Developer Guide
                  </a>
                </div>
              </div>
            </div>

            {/* Clean Symmetric Comparison Rows */}
            <div className="divide-y divide-giri-border">
              {COMPARE_ROWS.map((row) => (
                <div key={row.label} className="py-6 text-center space-y-3">
                  <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-giri-muted">
                    {row.label}
                  </span>
                  <div className="grid grid-cols-2 gap-6 items-center">
                    <div className="flex flex-col items-center gap-1.5 px-2">
                      <Layers className="h-5 w-5 text-giri-accentText" aria-hidden="true" />
                      <p className="text-sm sm:text-base font-semibold text-giri-text">
                        {row.leftVal}
                      </p>
                    </div>
                    <div className="flex flex-col items-center gap-1.5 px-2">
                      <Terminal className="h-5 w-5 text-giri-muted" aria-hidden="true" />
                      <p className="text-sm sm:text-base font-medium text-giri-secondary">
                        {row.rightVal}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>

      <Modal
        isOpen={Boolean(activePillar)}
        onClose={() => setActivePillar(null)}
        title={activePillar?.modalTitle}
      >
        {activePillar && (
          <div className="space-y-5">
            <StatusBadge tone="cyan" text={activePillar.tag} />
            <ul className="space-y-3">
              {activePillar.modalBody.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm text-giri-secondary">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-giri-accentText" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  const target = activePillar.actionPath;
                  setActivePillar(null);
                  onNavigate(target);
                }}
                className="giri-btn-primary"
              >
                <span>{activePillar.actionLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
