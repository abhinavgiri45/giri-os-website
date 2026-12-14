import React from 'react';
import { RevealSection } from './motion/MotionPrimitives';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const Reveal: React.FC<RevealProps> = ({ children, className = '', delayMs = 0 }) => {
  return (
    <RevealSection delay={delayMs / 1000} className={className}>
      {children}
    </RevealSection>
  );
};
