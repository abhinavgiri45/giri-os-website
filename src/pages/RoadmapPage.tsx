import React from 'react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { ROADMAP_MILESTONES, MilestoneStatus } from '../data/roadmap';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge, BadgeTone } from '../components/StatusBadge';
import { StaggerGrid, StaggerItem } from '../components/motion/MotionPrimitives';

interface RoadmapPageProps {
  onNavigate: (path: string) => void;
}

const STATUS_TONE: Record<MilestoneStatus, BadgeTone> = {
  Completed: 'emerald',
  'In Stabilization': 'cyan',
  'Phase 2 Native': 'blue',
  Planned: 'slate',
};

export const RoadmapPage: React.FC<RoadmapPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Engineering Lifecycle"
        title="Development Roadmap & Milestones"
        description="Honest milestone visibility across Debian 12 live-build foundations, Genesis 0.1 stabilization criteria, standalone Phase 2 C17/Qt 6 components, and future Wayland research."
        badgeText="Verified Repository State"
        badgeTone="cyan"
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <StaggerGrid className="giri-container space-y-6">
          {ROADMAP_MILESTONES.map((milestone) => (
            <StaggerItem key={milestone.id}>
              <article className="giri-panel-interactive p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-giri-accentText">
                      Milestone {String(milestone.id).padStart(2, '0')} · {milestone.phase}
                    </span>
                  </div>
                  <StatusBadge tone={STATUS_TONE[milestone.status]} text={milestone.status} />
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold text-giri-text">
                  {milestone.title}
                </h2>
                <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-giri-secondary">
                  {milestone.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 border-t border-giri-border pt-5">
                  {milestone.items.map((task) => (
                    <li key={task.label} className="flex items-start gap-2.5 text-sm text-giri-secondary">
                      {task.state === 'done' && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                      )}
                      {task.state === 'active' && (
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-giri-accentText" aria-hidden="true" />
                      )}
                      {task.state === 'pending' && (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-giri-muted" aria-hidden="true" />
                      )}
                      <span>{task.label}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-xs text-giri-muted">
                  source: {milestone.repoReference}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
};
