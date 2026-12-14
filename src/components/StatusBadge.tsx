import React from 'react';

export type BadgeTone = 'emerald' | 'cyan' | 'amber' | 'blue' | 'slate';

interface StatusBadgeProps {
  status?: BadgeTone;
  tone?: BadgeTone;
  label?: string;
  text?: string;
  pulse?: boolean;
  className?: string;
}

const TONE_MAP: Record<BadgeTone, { wrap: string; dot: string }> = {
  emerald: {
    wrap: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25',
    dot: 'bg-emerald-600 dark:bg-emerald-400',
  },
  cyan: {
    wrap: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-500/10 dark:text-sky-300 dark:border-sky-500/25',
    dot: 'bg-sky-600 dark:bg-sky-400',
  },
  amber: {
    wrap: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/25',
    dot: 'bg-amber-600 dark:bg-amber-400',
  },
  blue: {
    wrap: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/25',
    dot: 'bg-blue-600 dark:bg-blue-400',
  },
  slate: {
    wrap: 'bg-zinc-100 text-zinc-700 border-zinc-300 dark:bg-white/10 dark:text-zinc-300 dark:border-white/15',
    dot: 'bg-zinc-500 dark:bg-zinc-400',
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  tone,
  label,
  text,
  pulse = false,
  className = '',
}) => {
  const resolvedTone = tone || status || 'cyan';
  const style = TONE_MAP[resolvedTone] || TONE_MAP.cyan;
  const content = text || label || '';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide theme-transition ${style.wrap} ${className}`.trim()}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
        {pulse && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${style.dot}`}
          />
        )}
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${style.dot}`} />
      </span>
      <span>{content}</span>
    </span>
  );
};
