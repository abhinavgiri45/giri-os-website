import React from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { DEV_GUIDES, DEV_REPO_STRUCTURE } from '../data/developers';
import { PageHeader } from '../components/PageHeader';
import { CodeBlock } from '../components/CodeBlock';
import { RevealSection, StaggerGrid, StaggerItem } from '../components/motion/MotionPrimitives';

interface DevelopersPageProps {
  onNavigate: (path: string) => void;
}

export const DevelopersPage: React.FC<DevelopersPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Developer Portal"
        title="Build, Audit & Contribute"
        description="Inspect the repository structure, compile the standalone Phase 2 C17/C++20/Qt 6 native workspace, or build local Debian 12 live-build test images."
        badgeText="GPL-3.0-or-later"
        badgeTone="blue"
        onNavigate={onNavigate}
        actions={
          <a
            href="https://github.com/abhinavgiri45/giri-os"
            target="_blank"
            rel="noopener noreferrer"
            className="group giri-btn-primary"
          >
            <span>Open GitHub Repository</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        }
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <div className="giri-container space-y-12">
          <RevealSection>
            <div className="giri-panel p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <FolderGit2 className="h-5 w-5 text-giri-accentText" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-giri-text">
                  Repository Directory Layout
                </h2>
              </div>

              <StaggerGrid className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {DEV_REPO_STRUCTURE.map((entry) => (
                  <StaggerItem key={entry.path}>
                    <div className="rounded-xl border border-giri-border bg-giri-surfaceSubtle p-4 h-full theme-transition">
                      <code className="font-mono text-xs font-semibold text-giri-accentText">
                        {entry.path}
                      </code>
                      <p className="mt-1.5 text-sm text-giri-secondary">{entry.role}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </RevealSection>

          <div className="space-y-8">
            {DEV_GUIDES.map((guide, i) => (
              <RevealSection key={guide.id} delay={i * 0.05}>
                <div className="space-y-3">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-giri-text">
                    {guide.title}
                  </h2>
                  <p className="text-sm sm:text-base text-giri-secondary">{guide.description}</p>
                  <CodeBlock title={guide.title} code={guide.code} language={guide.language} />
                </div>
              </RevealSection>
            ))}
          </div>

          <RevealSection>
            <div className="giri-panel p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl space-y-1.5">
                <h2 className="font-display text-xl font-bold text-giri-text">
                  Submitting Patches &amp; Pull Requests
                </h2>
                <p className="text-sm text-giri-secondary">
                  All technical architectural work is led openly on GitHub by Founder &amp; Lead Architect Abhinav Giri alongside open-source contributors. Please test ISO and native CMake builds prior to opening a PR.
                </p>
              </div>
              <a
                href="https://github.com/abhinavgiri45/giri-os/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="group giri-btn-secondary shrink-0"
              >
                <span>Browse Open Issues</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
};
