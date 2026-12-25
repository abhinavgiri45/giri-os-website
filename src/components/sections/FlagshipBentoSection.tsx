import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RevealSection } from '../motion/MotionPrimitives';

interface FlagshipBentoSectionProps {
  onNavigate: (path: string) => void;
}

export const FlagshipBentoSection: React.FC<FlagshipBentoSectionProps> = ({ onNavigate }) => (
  <section id="bento-highlights" className="border-b border-giri-border bg-giri-bg py-20 sm:py-24 lg:py-28 theme-transition">
    <div className="giri-container">
      <RevealSection className="mb-10 text-center sm:mb-12">
        <h2 className="giri-section-title">A Debian system with a distinct desktop</h2>
        <p className="giri-lead mx-auto mt-3 max-w-2xl">Giri OS develops Giri Space on top of Debian GNU/Linux. The project is in active development, with validation limits documented alongside the work.</p>
      </RevealSection>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="overflow-hidden rounded-2xl border border-giri-border bg-giri-surface">
          <img src="/images/evidence/giri-space-live-uefi.png" alt="Giri Space desktop captured in a VirtualBox UEFI live session" width={1280} height={800} loading="lazy" decoding="async" className="block h-auto w-full object-contain" />
          <div className="p-5"><p className="font-mono text-xs text-giri-muted">LIVE VM CAPTURE · 25 DECEMBER 2026</p><h3 className="mt-2 font-display text-xl font-semibold text-giri-text">Giri Space desktop</h3><p className="mt-2 text-sm leading-relaxed text-giri-secondary">Topbar, workspace and dock in a VirtualBox UEFI live session. This capture does not represent an installed system.</p></div>
        </article>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ['Foundation', 'Debian 12 Bookworm', 'The current Genesis image is assembled with Debian live-build.'],
            ['Desktop session', 'Linux 6.1 · X11', 'The M1.5 VM reported Linux 6.1.0-59-amd64 with Openbox and Picom.'],
            ['Observed', 'BIOS + UEFI live boot', 'Both boot modes were observed in VirtualBox. Physical hardware is not verified.'],
            ['Release', 'In development', 'No public ISO; disk installation and first boot were not completed in the VM.'],
          ].map(([eyebrow, title, detail]) => <article key={eyebrow} className="rounded-2xl border border-giri-border bg-giri-surfaceSubtle p-5"><p className="font-mono text-[11px] uppercase tracking-wider text-giri-accentText">{eyebrow}</p><h3 className="mt-2 font-display text-lg font-semibold text-giri-text">{title}</h3><p className="mt-2 text-sm leading-relaxed text-giri-secondary">{detail}</p></article>)}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => onNavigate('/desktop')} className="giri-btn-secondary">Explore Giri Space <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
        <button type="button" onClick={() => onNavigate('/technology')} className="giri-btn-ghost">Read the technology notes</button>
      </div>
    </div>
  </section>
);
