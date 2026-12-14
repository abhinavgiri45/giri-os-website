import React from 'react';
import { CHANGELOG_ENTRIES } from '../data/changelog';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { StaggerGrid, StaggerItem } from '../components/motion/MotionPrimitives';

interface ChangelogPageProps {
  onNavigate: (path: string) => void;
}

export const ChangelogPage: React.FC<ChangelogPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Engineering History"
        title="Changelog"
        description="Chronological record of verified engineering milestones across Genesis 0.1 stabilization and standalone Phase 2 C17/Qt 6 platform foundations."
        badgeText="feature/genesis-stabilization"
        badgeTone="cyan"
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <StaggerGrid className="giri-container max-w-4xl space-y-6">
          {CHANGELOG_ENTRIES.map((entry) => (
            <StaggerItem key={entry.version}>
              <article className="giri-panel-interactive p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge tone="blue" text={entry.tag} />
                    <span className="font-mono text-xs text-giri-muted">{entry.date}</span>
                  </div>
                  <span className="font-mono text-xs text-giri-accentText">
                    ref: {entry.commitRef}
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold text-giri-text">
                  {entry.version}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-giri-secondary">
                  {entry.summary}
                </p>

                <ul className="space-y-2 border-t border-giri-border pt-4">
                  {entry.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-giri-secondary">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-giri-accentText" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
};
