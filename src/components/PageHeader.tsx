import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { StatusBadge, BadgeTone } from './StatusBadge';
import { GIRI_EASE, MaskedText } from './motion/MotionPrimitives';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  badgeText?: string;
  badgeTone?: BadgeTone;
  onNavigate: (path: string) => void;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  badgeText,
  badgeTone = 'cyan',
  onNavigate,
  actions,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-b border-giri-border bg-giri-bg giri-hero-backdrop pt-10 pb-14 sm:pt-14 sm:pb-18 theme-transition">
      <div className="giri-container">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="group inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs text-giri-muted transition-colors hover:text-giri-accentText"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Back to Overview</span>
        </a>

        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: GIRI_EASE }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="giri-eyebrow">{eyebrow}</span>
              {badgeText && <StatusBadge tone={badgeTone} text={badgeText} />}
            </motion.div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-giri-text">
              <MaskedText delay={0.06}>{title}</MaskedText>
            </h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: GIRI_EASE }}
              className="giri-lead max-w-2xl"
            >
              {description}
            </motion.p>
          </div>

          {actions && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: GIRI_EASE }}
              className="shrink-0"
            >
              {actions}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
