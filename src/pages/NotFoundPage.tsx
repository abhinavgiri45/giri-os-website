import React from 'react';
import { BookOpen, Home, Layers, Terminal } from 'lucide-react';
import { RevealSection } from '../components/motion/MotionPrimitives';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-giri-bg py-20 theme-transition">
      <RevealSection className="giri-container max-w-xl text-center">
        <span className="giri-eyebrow">Error 404 · Route Not Found</span>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-giri-text">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-giri-secondary">
          The requested path does not match any active Giri OS product page,
          documentation article, or engineering portal.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="giri-btn-primary"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/features')}
            className="giri-btn-secondary"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>Features</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/docs')}
            className="giri-btn-secondary"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Documentation</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/downloads')}
            className="giri-btn-secondary"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>Release Status</span>
          </button>
        </div>
      </RevealSection>
    </section>
  );
};
