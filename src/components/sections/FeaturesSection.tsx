import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FEATURES_DATA, ComponentMaturity } from '../../data/features';
import { StatusBadge, BadgeTone } from '../StatusBadge';
import { RevealSection, StaggerGrid, StaggerItem } from '../motion/MotionPrimitives';

interface FeaturesSectionProps {
  onNavigate: (path: string) => void;
}

const MATURITY_TONE: Record<ComponentMaturity, BadgeTone> = {
  'Implemented Prototype': 'emerald',
  'In Stabilization': 'cyan',
  'Phase 2 Native (Not in ISO)': 'blue',
  Experimental: 'amber',
  Planned: 'slate',
};

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="features"
      className="border-b border-giri-border bg-giri-bg py-20 sm:py-28 lg:py-32 theme-transition"
    >
      <div className="giri-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Editorial Lead */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start">
            <RevealSection>
              <span className="giri-eyebrow">02 / System Capabilities</span>
              <h2 className="giri-section-title mt-3">
                Engineered modularity, documented honestly.
              </h2>
              <p className="giri-lead mt-4">
                Every subsystem is labeled by its verifiable implementation state in the
                repository — clearly separating live-build components from experimental
                tracks and standalone Phase 2 native C/Qt libraries.
              </p>

              {/* Neutral Theme-Aware Status Legend */}
              <div className="mt-7 giri-panel p-5 space-y-3">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-giri-muted">
                  Maturity Classification
                </p>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge tone="cyan" text="In Stabilization (ISO Target)" />
                  <StatusBadge tone="emerald" text="Implemented Prototype" />
                  <StatusBadge tone="blue" text="Phase 2 Native (Not in ISO)" />
                  <StatusBadge tone="amber" text="Experimental" />
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="/features"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/features');
                  }}
                  className="group giri-btn-secondary"
                >
                  <span>Inspect Detailed Specs</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </RevealSection>
          </div>

          {/* Staggered Architectural Grid */}
          <div className="lg:col-span-8">
            <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FEATURES_DATA.map((feature) => (
                <StaggerItem key={feature.id} className="h-full">
                  <article className="giri-panel-interactive flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-giri-muted">
                          {feature.category}
                        </span>
                        <StatusBadge
                          tone={MATURITY_TONE[feature.maturity]}
                          text={feature.badgeText}
                        />
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold text-giri-text">
                        {feature.name}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-giri-secondary">
                        {feature.summary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-giri-border pt-3.5 flex flex-col gap-1">
                      <span className="font-mono text-[11px] font-medium text-giri-accentText">
                        {feature.stack}
                      </span>
                      <span className="font-mono text-[11px] text-giri-muted">
                        src: {feature.repoPath}
                      </span>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
};
