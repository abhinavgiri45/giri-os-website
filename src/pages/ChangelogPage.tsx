import React from 'react';
import { ExternalLink } from 'lucide-react';

export const ChangelogPage: React.FC = () => <section className="pt-28 pb-20"><div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
  <p className="text-xs font-semibold tracking-widest uppercase text-giri-blue dark:text-cyan-400">Release notes</p><h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-giri-text">Development log</h1>
  <p className="mt-5 max-w-3xl text-lg leading-relaxed text-giri-muted">Giri OS 0.1 Genesis is the current development milestone. It is not a stable release or public beta.</p>
  <article className="mt-10 border-l-2 border-giri-blue pl-5"><p className="text-xs uppercase tracking-widest text-giri-muted">25 December 2026 · M1.5 validation</p><h2 className="mt-2 text-xl font-bold text-giri-text">VirtualBox live-session findings</h2><ul className="mt-4 list-disc pl-5 space-y-2 text-sm leading-6 text-giri-muted"><li>BIOS and UEFI live desktops booted in VirtualBox.</li><li>Giri Files opened; mount-list and sizing defects were recorded.</li><li>Control Center did not map within the capture window.</li><li>Calamares opened, but installation was blocked by available memory.</li><li>Security findings remain open; installed-system and physical-hardware validation did not complete.</li></ul><p className="mt-4 text-sm text-amber-600 dark:text-amber-400">Readiness verdict: HOLD — not ready for public beta.</p></article>
  <a href="https://github.com/abhinavgiri45/giri-os/releases" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-8 text-sm text-giri-blue hover:underline">Check official GitHub release records <ExternalLink size={15}/></a>
</div></section>;
