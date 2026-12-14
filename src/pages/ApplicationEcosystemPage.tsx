import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ECOSYSTEM_PRODUCTS } from '../data/ecosystems';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { ClipRevealFrame, StaggerGrid, StaggerItem } from '../components/motion/MotionPrimitives';

interface ApplicationEcosystemPageProps {
  onNavigate: (path: string) => void;
}

export const ApplicationEcosystemPage: React.FC<ApplicationEcosystemPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Software Ecosystem"
        title="Application Compatibility & Store"
        description="Unified Linux package delivery alongside experimental Windows prefix support and long-term Waydroid Android integration research."
        badgeText="Native First · Experimental Bridges"
        badgeTone="cyan"
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <StaggerGrid className="giri-container space-y-10">
          {ECOSYSTEM_PRODUCTS.map((product) => (
            <StaggerItem key={product.id}>
              <article className="giri-glass-frame grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                <ClipRevealFrame className="lg:col-span-6 overflow-hidden rounded-xl border border-giri-border bg-[#090D14]">
                  <img
                    src={product.screenshot}
                    alt={product.screenshotAlt}
                    width={1100}
                    height={740}
                    loading="lazy"
                    className="block h-auto w-full object-cover"
                  />
                </ClipRevealFrame>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge tone={product.statusTone} text={product.status} />
                    <span className="font-mono text-xs text-giri-muted">{product.runtimeStack}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-giri-text">
                    {product.name}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-giri-secondary">
                    {product.description}
                  </p>

                  <ul className="space-y-2">
                    {product.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-giri-secondary">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-giri-accentText" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="rounded-lg border border-giri-border bg-giri-surfaceSubtle p-3 text-xs text-giri-muted">
                    <strong className="text-giri-text">Limitation Note: </strong>
                    {product.boundaries[0]}
                  </p>

                  <a
                    href={product.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(product.route);
                    }}
                    className="group giri-btn-primary"
                  >
                    <span>Inspect {product.name} Details</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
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
