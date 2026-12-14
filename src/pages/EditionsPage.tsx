import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { EDITIONS_DATA } from '../data/editions';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { StaggerGrid, StaggerItem } from '../components/motion/MotionPrimitives';

interface EditionsPageProps {
  onNavigate: (path: string) => void;
}

export const EditionsPage: React.FC<EditionsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="System Configurations"
        title="Editions & Engineering Targets"
        description="Compare the primary Debian 12 Genesis Desktop stabilization target alongside the Phase 2 native C17/Qt 6 workspace and future minimal footprint builds."
        badgeText="x86_64 Architecture"
        badgeTone="cyan"
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <StaggerGrid className="giri-container grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EDITIONS_DATA.map((edition) => (
            <StaggerItem key={edition.id} className="h-full">
              <article className="giri-panel-interactive flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusBadge tone={edition.statusTone} text={edition.status} />
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold text-giri-text">
                    {edition.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-giri-secondary">
                    {edition.description}
                  </p>

                  <dl className="mt-5 space-y-2 border-y border-giri-border py-4 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-giri-muted">Base</dt>
                      <dd className="font-mono text-giri-text text-right">{edition.base}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-giri-muted">Kernel</dt>
                      <dd className="font-mono text-giri-text text-right">{edition.kernel}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-giri-muted">Stack</dt>
                      <dd className="font-mono text-giri-accentText text-right">{edition.desktopStack}</dd>
                    </div>
                  </dl>

                  <ul className="mt-5 space-y-2">
                    {edition.included.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-giri-secondary">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-giri-accentText" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-giri-border pt-4 space-y-4">
                  <p className="text-xs text-giri-muted">{edition.notes}</p>
                  <a
                    href="/downloads"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/downloads');
                    }}
                    className="group giri-btn-secondary w-full justify-center text-xs"
                  >
                    <span>Inspect Release Status</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
};
