import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SYSTEM_STATUS_MATRIX, VERIFIED_COMMITS } from '../data/status';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge, BadgeTone } from '../components/StatusBadge';
import { RevealSection } from '../components/motion/MotionPrimitives';

interface StatusPageProps {
  onNavigate: (path: string) => void;
}

const STATE_TONE: Record<string, BadgeTone> = {
  Stabilizing: 'cyan',
  'Compiled Standalone': 'blue',
  Experimental: 'amber',
  'Inactive on ISO': 'slate',
};

export const StatusPage: React.FC<StatusPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Engineering Telemetry Ledger"
        title="Subsystem Readiness & Status"
        description="Real component readiness verified against abhinavgiri45/giri-os (feature/genesis-stabilization), free of fabricated uptime gauges or mock health checks."
        badgeText="Active Stabilization"
        badgeTone="cyan"
        onNavigate={onNavigate}
        actions={
          <a
            href="https://github.com/abhinavgiri45/giri-os/commits/feature/genesis-stabilization"
            target="_blank"
            rel="noopener noreferrer"
            className="group giri-btn-secondary"
          >
            <span>Inspect GitHub Commits</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        }
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <div className="giri-container space-y-12">
          <RevealSection>
            <div className="giri-panel p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-giri-text">
                Component Maturity Matrix
              </h2>
              <p className="mt-2 text-sm text-giri-muted">
                Distinguishes active ISO runtime components from standalone Phase 2 C/Qt builds and experimental prototypes.
              </p>

              <div className="mt-6 divide-y divide-giri-border">
                {SYSTEM_STATUS_MATRIX.map((row) => (
                  <div
                    key={row.name}
                    className="grid grid-cols-1 gap-3 py-4 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="lg:col-span-4">
                      <h3 className="font-display text-base font-semibold text-giri-text">
                        {row.name}
                      </h3>
                      <span className="font-mono text-[11px] text-giri-muted">{row.scope}</span>
                    </div>
                    <div className="lg:col-span-3">
                      <StatusBadge tone={STATE_TONE[row.state] || 'cyan'} text={row.state} />
                    </div>
                    <p className="lg:col-span-5 text-sm text-giri-secondary">{row.notes}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div className="giri-panel p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-giri-text">
                Recent Verified Commits (abhinavgiri45/giri-os)
              </h2>

              <div className="mt-6 divide-y divide-giri-border">
                {VERIFIED_COMMITS.map((commit) => (
                  <div
                    key={commit.hash}
                    className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <code className="rounded border border-giri-border bg-giri-surfaceSubtle px-2 py-0.5 font-mono text-xs text-giri-accentText">
                        {commit.hash}
                      </code>
                      <span className="text-sm font-medium text-giri-text">{commit.message}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 font-mono text-xs text-giri-muted">
                      <span>{commit.area}</span>
                      <span>{commit.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
};
