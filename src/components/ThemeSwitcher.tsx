import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemePreference, useTheme } from '../hooks/useTheme';
import { GIRI_SPRING } from './motion/MotionPrimitives';

interface ThemeSwitcherProps {
  layoutGroupId: string;
  showLabels?: boolean;
  className?: string;
}

const OPTIONS: Array<{
  value: ThemePreference;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  layoutGroupId,
  showLabels = false,
  className = '',
}) => {
  const { preference, setPreference } = useTheme();

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setPreference(OPTIONS[(idx + 1) % OPTIONS.length].value);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setPreference(OPTIONS[(idx - 1 + OPTIONS.length) % OPTIONS.length].value);
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Color theme preference"
      className={`inline-flex items-center rounded-lg border border-giri-border bg-giri-surfaceSubtle p-0.5 theme-transition ${className}`.trim()}
    >
      {OPTIONS.map((opt, idx) => {
        const Icon = opt.icon;
        const selected = preference === opt.value;

        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`${opt.label} theme`}
            title={`${opt.label} theme`}
            data-theme-option={opt.value}
            onClick={() => setPreference(opt.value)}
            onKeyDown={(e) => onKeyDown(e, idx)}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors duration-200 ${
              showLabels
                ? 'min-h-[40px] flex-1 px-3 py-1.5 text-xs'
                : 'h-8 w-8 text-xs'
            } ${
              selected
                ? 'text-giri-text'
                : 'text-giri-muted hover:text-giri-text'
            }`}
          >
            {selected && (
              <motion.span
                layoutId={layoutGroupId}
                transition={GIRI_SPRING}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-md border border-giri-border bg-giri-surface shadow-sm"
              />
            )}
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {showLabels && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
};
