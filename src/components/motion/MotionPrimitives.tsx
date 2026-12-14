import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export const GIRI_EASE = [0.22, 1, 0.36, 1] as const;

export const GIRI_SPRING = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.85,
} as const;

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-giri-accent via-sky-500 to-cyan-400"
    />
  );
};

interface MaskedTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const MaskedText: React.FC<MaskedTextProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <motion.span
        className="inline-block"
        initial={{ y: '108%', opacity: 0.15 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: GIRI_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
};

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const RevealSection: React.FC<RevealSectionProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 28,
}) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: GIRI_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
  staggerDelay = 0.065,
}) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22, scale: 0.985 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.56, ease: GIRI_EASE },
        },
      }}
      whileHover={{ y: -3, transition: { duration: 0.22, ease: GIRI_EASE } }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ClipRevealFrameProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const ClipRevealFrame: React.FC<ClipRevealFrameProps> = ({
  children,
  className = '',
  delay = 0.05,
}) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(6% 3% 6% 3% round 14px)', opacity: 0.35, scale: 1.025 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 14px)', opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.78, delay, ease: GIRI_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
