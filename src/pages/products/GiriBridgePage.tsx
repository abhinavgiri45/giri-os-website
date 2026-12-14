import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ECOSYSTEM_PRODUCTS } from '../../data/ecosystems';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { ClipRevealFrame, RevealSection } from '../../components/motion/MotionPrimitives';

interface ProductPageProps {
  onNavigate: (path: string) => void;
}

export const GiriBridgePage: React.FC<ProductPageProps> = ({ onNavigate }) => {
  const product = ECOSYSTEM_PRODUCTS.find((p) => p.id === 'giri-bridge')!;

  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Compatibility Layer"
        title={product.name}
        description={product.description}
        badgeText={product.status}
        badgeTone={product.statusTone}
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
            <span>Full Ecosystem</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        }
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <div className="giri-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <ClipRevealFrame className="lg:col-span-7 giri-glass-frame rounded-2xl p-3">
            <img
              src={product.screenshot}
              alt={product.screenshotAlt}
              width={1060}
              height={700}
              className="w-full rounded-xl border border-giri-border bg-[#090D14]"
            />
          </ClipRevealFrame>

          <RevealSection delay={0.1} className="lg:col-span-5 giri-panel p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <StatusBadge tone={product.statusTone} text={product.status} />
              <span className="font-mono text-xs text-giri-muted">{product.runtimeStack}</span>
            </div>

            <h2 className="font-display text-2xl font-bold text-giri-text">Managed Wine Prefixes</h2>
            <ul className="space-y-3">
              {product.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-sm text-giri-secondary">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-giri-accentText" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-giri-border pt-4 text-xs leading-relaxed text-giri-muted">
              <strong className="text-giri-text">Experimental Caveat: </strong>
              {product.boundaries[0]}
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
};
