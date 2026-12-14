import React from 'react';
import { ArrowUpRight, Lock, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { RevealSection, StaggerGrid, StaggerItem } from '../components/motion/MotionPrimitives';

interface SecurityPageProps {
  onNavigate: (path: string) => void;
}

const SECURITY_PRINCIPLES = [
  {
    title: 'Zero Forced Telemetry',
    description:
      'Giri OS omits advertising SDKs, behavioral analytics daemons, or unrequested background telemetry reporting to third-party endpoints.',
  },
  {
    title: 'Upstream Debian 12 Security Cadence',
    description:
      'Built directly atop Debian 12 Bookworm and upstream Linux 6.1 LTS, keeping system packages aligned with upstream security patches and reproducible APT feeds.',
  },
  {
    title: 'PolicyKit Privilege Boundaries',
    description:
      'Administrative tasks in Giri Store and installer flows are gated explicitly through standard PolicyKit prompts and standard Linux PAM authentication.',
  },
  {
    title: 'GPL-3.0-or-later Open Auditability',
    description:
      'Build scripts, desktop shell applets, native C17/C++20 codebases, and system hooks remain inspectable publicly in Git without proprietary black-box agents.',
  },
];

export const SecurityPage: React.FC<SecurityPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Trust & Privacy"
        title="Security & Privacy Architecture"
        description="Built on open auditability, Debian security inheritance, PolicyKit privilege boundaries, and zero forced background telemetry."
        badgeText="Open Source · Zero Telemetry"
        badgeTone="emerald"
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <div className="giri-container space-y-10">
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SECURITY_PRINCIPLES.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <article className="giri-panel-interactive h-full p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-2.5 text-giri-accentText">
                    <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-xl font-bold text-giri-text">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-giri-secondary">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <RevealSection>
            <div className="giri-panel p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-giri-accentText">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Responsible Vulnerability Disclosure</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-giri-text">
                  Report Security Vulnerabilities via GitHub Advisories
                </h2>
                <p className="text-sm text-giri-secondary">
                  If you identify a privilege-escalation defect, packaging issue, or session
                  security concern in Giri OS, submit a private Security Advisory directly
                  against the official GitHub repository.
                </p>
              </div>

              <a
                href="https://github.com/abhinavgiri45/giri-os/security/advisories/new"
                target="_blank"
                rel="noopener noreferrer"
                className="group giri-btn-primary shrink-0"
              >
                <span>Open GitHub Advisory</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
};
