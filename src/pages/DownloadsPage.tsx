import React from 'react';
import { ArrowUpRight, AlertCircle, CheckCircle2, Terminal } from 'lucide-react';
import { RELEASE_STATUS, SYSTEM_REQUIREMENTS } from '../data/downloads';
import { DEV_GUIDES } from '../data/developers';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { CodeBlock } from '../components/CodeBlock';
import { RevealSection } from '../components/motion/MotionPrimitives';

interface DownloadsPageProps {
  onNavigate: (path: string) => void;
}

export const DownloadsPage: React.FC<DownloadsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Distribution & Release Status"
        title="Get Giri OS"
        description="Giri OS 0.1 Genesis is currently undergoing active pre-release stabilization. No public ISO image has been published yet — source builds and local live-build verification remain open on GitHub."
        badgeText="Pre-Release Stabilization"
        badgeTone="amber"
        onNavigate={onNavigate}
        actions={
          <a
            href={RELEASE_STATUS.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group giri-btn-primary"
          >
            <span>Inspect OS Repository</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        }
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <div className="giri-container space-y-12">
          <RevealSection>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 giri-panel border-amber-500/40 dark:border-amber-500/30 p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-amber-700 dark:text-amber-300">
                    <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                      Public ISO Download Unavailable
                    </span>
                  </div>
                  <StatusBadge tone="cyan" text={RELEASE_STATUS.branch} />
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-giri-text">
                  0.1 Genesis is in active stabilization before public release.
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-giri-secondary">
                  A public bootable ISO image will only be hosted once hybrid bootloader behavior,
                  PolicyKit permissions, installer partitioning, and session crash recovery
                  pass verifiable end-to-end tests. We intentionally withhold premature download
                  links and invented release dates.
                </p>

                <div className="border-t border-giri-border pt-5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-giri-text">
                    Active Release Blockers
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {RELEASE_STATUS.blockers.map((blocker) => (
                      <li key={blocker} className="flex items-start gap-2.5 text-sm text-giri-secondary">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-giri-accentText" />
                        <span>{blocker}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 giri-panel p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-giri-accentText">
                    Target Build Metadata
                  </h3>
                  <dl className="mt-5 divide-y divide-giri-border text-sm">
                    <div className="flex justify-between py-3">
                      <dt className="text-giri-muted">Milestone</dt>
                      <dd className="font-medium text-giri-text">{RELEASE_STATUS.version}</dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-giri-muted">Base System</dt>
                      <dd className="font-medium text-giri-text">{RELEASE_STATUS.baseSystem}</dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-giri-muted">Kernel</dt>
                      <dd className="font-medium text-giri-text">{RELEASE_STATUS.kernel}</dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-giri-muted">Architecture</dt>
                      <dd className="font-mono text-xs text-giri-accentText">{RELEASE_STATUS.architecture}</dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-giri-muted">License</dt>
                      <dd className="font-mono text-xs text-giri-text">{RELEASE_STATUS.license}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href="/roadmap"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/roadmap');
                    }}
                    className="giri-btn-secondary w-full justify-center"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                    <span>Track Stabilization Milestones</span>
                  </a>
                  <a
                    href={RELEASE_STATUS.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="giri-btn-ghost w-full justify-center"
                  >
                    <span>Check GitHub Releases Feed</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={0.08}>
            <div className="giri-panel p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-giri-text">
                Target Hardware &amp; Virtual Machine Specifications
              </h2>
              <p className="mt-2 text-sm text-giri-muted">
                Verified baseline resource requirements for testing local Debian live-build outputs inside QEMU, KVM, or VirtualBox.
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-giri-border font-mono text-xs uppercase tracking-wider text-giri-muted">
                      <th className="py-3 pr-4">Subsystem</th>
                      <th className="py-3 px-4">Minimum</th>
                      <th className="py-3 pl-4">Recommended</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-giri-border">
                    {SYSTEM_REQUIREMENTS.map((req) => (
                      <tr key={req.label}>
                        <td className="py-3.5 pr-4 font-medium text-giri-text">{req.label}</td>
                        <td className="py-3.5 px-4 text-giri-muted">{req.minimum}</td>
                        <td className="py-3.5 pl-4 text-giri-secondary">{req.recommended}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={0.12}>
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-5 w-5 text-giri-accentText" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-giri-text">
                  Inspect &amp; Build Locally on Debian 12
                </h2>
              </div>
              <p className="max-w-2xl text-sm text-giri-secondary">
                Developers who want to audit or test Giri OS ahead of the Genesis 0.1 public release can clone the active repository and build locally on Debian 12 Bookworm (amd64).
              </p>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <CodeBlock title="Clone Stabilization Branch" code={DEV_GUIDES[0].code} />
                <CodeBlock title="Local Debian live-build & QEMU" code={DEV_GUIDES[2].code} />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
};
