import React, { useEffect, useState } from 'react';

interface SectionNode {
  id: string;
  label: string;
}

const SECTIONS: SectionNode[] = [
  { id: 'home', label: 'Hero' },
  { id: 'bento-highlights', label: 'Highlights' },
  { id: 'desktop', label: 'Desktop' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'applications', label: 'Ecosystem' },
  { id: 'development', label: 'Comparison' },
  { id: 'architecture', label: 'Specs' },
  { id: 'about', label: 'About' },
];

interface SectionIndexRailProps {
  onNavigate: (path: string) => void;
}

export const SectionIndexRail: React.FC<SectionIndexRailProps> = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const updateActive = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.36;
      let current = 'home';
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollMid) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <aside
      aria-label="Section index"
      className="hidden min-[1440px]:flex fixed right-3 top-1/2 z-30 -translate-y-1/2 flex-col items-end gap-2.5"
    >
      {SECTIONS.map((sec, idx) => {
        const isActive = activeId === sec.id;
        const href = sec.id === 'home' ? '/' : `/#${sec.id}`;

        return (
          <a
            key={sec.id}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(href);
            }}
            aria-label={`Jump to ${sec.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center gap-2 py-0.5"
          >
            <span className="pointer-events-none rounded-md border border-giri-border bg-giri-surface/95 px-2 py-0.5 font-mono text-[11px] tracking-wide text-giri-text shadow-md backdrop-blur-md translate-x-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
              {String(idx + 1).padStart(2, '0')} · {sec.label}
            </span>
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 ease-editorial ${
                isActive
                  ? 'w-5 bg-giri-accentText opacity-100'
                  : 'w-2.5 bg-giri-borderStrong opacity-65 group-hover:w-4 group-hover:bg-giri-text group-hover:opacity-90'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
};
