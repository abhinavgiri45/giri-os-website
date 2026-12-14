import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { FEATURES_DATA, ComponentMaturity } from '../data/features';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge, BadgeTone } from '../components/StatusBadge';
import { GIRI_SPRING, StaggerGrid, StaggerItem } from '../components/motion/MotionPrimitives';

interface FeaturesPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES = ['All', 'Desktop Shell', 'Native Platform', 'Applications', 'System & Boot'] as const;

const MATURITY_TONE: Record<ComponentMaturity, BadgeTone> = {
  'Implemented Prototype': 'emerald',
  'In Stabilization': 'cyan',
  'Phase 2 Native (Not in ISO)': 'blue',
  Experimental: 'amber',
  Planned: 'slate',
};

export const FeaturesPage: React.FC<FeaturesPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    selectedCategory === 'All'
      ? FEATURES_DATA
      : FEATURES_DATA.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="System Architecture & Capabilities"
        title="Features & Subsystem Matrix"
        description="Every Giri OS desktop shell module, standalone native library, compatibility tool, and build component documented by verified source-tree maturity."
        badgeText="Debian 12 Bookworm · x86_64"
        badgeTone="cyan"
        onNavigate={onNavigate}
        actions={
          <a
            href="/features/application-ecosystem"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/features/application-ecosystem');
            }}
            className="group giri-btn-secondary"
          >
            <span>Application Ecosystem</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        }
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <div className="giri-container">
          <div
            role="tablist"
            aria-label="Filter subsystems by layer"
            className="flex gap-2 overflow-x-auto pb-4"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative z-10 shrink-0 min-h-[44px] rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'border-giri-accent/45 text-giri-text'
                      : 'border-giri-border bg-giri-surface text-giri-muted hover:border-giri-borderStrong hover:text-giri-text'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="features-cat-pill"
                      transition={GIRI_SPRING}
                      className="absolute inset-0 -z-10 rounded-lg bg-giri-surfaceSubtle shadow-sm"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          <StaggerGrid key={selectedCategory} className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filtered.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <article className="giri-panel-interactive flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-giri-muted">
                        {item.category}
                      </span>
                      <StatusBadge
                        tone={MATURITY_TONE[item.maturity]}
                        text={item.badgeText}
                      />
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold text-giri-text">
                      {item.name}
                    </h2>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-giri-secondary">
                      {item.details}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-giri-border pt-4">
                      {item.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2.5 text-sm text-giri-secondary">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-giri-accentText" aria-hidden="true" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-giri-border pt-4 font-mono text-xs">
                    <span className="text-giri-accentText">{item.stack}</span>
                    <span className="text-giri-muted">path: {item.repoPath}</span>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
};
