import React from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, CircleDashed } from 'lucide-react';

const rows = [
  ['BIOS live boot', 'Verified in VirtualBox M1.5'],
  ['UEFI live boot', 'Verified in VirtualBox M1.5'],
  ['Giri Files in live session', 'Opened; layout defects recorded'],
  ['Giri Control Center', 'Launch delay defect recorded'],
  ['Calamares disk install', 'Blocked at memory check; not completed'],
  ['Installed first boot and persistence', 'Not verified'],
  ['Physical hardware acceptance', 'Not verified'],
];

export const StatusPage: React.FC = () => <section className="pt-28 pb-20">
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <p className="text-xs font-semibold tracking-widest uppercase text-giri-blue dark:text-cyan-400">Project status · M1.5 evidence, 25 December 2026</p>
    <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-giri-text">Development status</h1>
    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-giri-muted">Giri OS 0.1 Genesis is in active development. The latest readiness verdict is HOLD: do not release as a public beta until installation, security and physical hardware checks are complete.</p>
    <div className="mt-8 grid sm:grid-cols-2 gap-4">{rows.map(([name, status], i) => <div key={name} className="flex gap-3 p-4 border border-giri-border rounded-lg bg-giri-surface"><span className="mt-0.5">{i < 2 ? <CheckCircle2 className="w-5 h-5 text-emerald-500"/> : i < 4 ? <AlertTriangle className="w-5 h-5 text-amber-500"/> : <CircleDashed className="w-5 h-5 text-giri-muted"/>}</span><div><h2 className="text-sm font-semibold text-giri-text">{name}</h2><p className="mt-1 text-xs text-giri-muted">{status}</p></div></div>)}</div>
    <h2 className="mt-12 text-2xl font-bold text-giri-text">Known open findings</h2>
    <ul className="mt-4 space-y-3 text-sm leading-6 text-giri-muted"><li>Live-session sudoers cleanup and account-switching security fixes are not closed in the tested M1.5 image.</li><li>Giri Files had mount-list clutter and work-area sizing issues; Control Center did not appear within the four-second capture window.</li><li>Calamares could not proceed because the test host did not have the required usable memory. Installation, first login and persistence remain unverified.</li><li>Physical Intel HD Graphics 2000 acceptance was not performed.</li></ul>
    <a href="https://github.com/abhinavgiri45/giri-os" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-8 text-sm text-giri-blue hover:underline">Source, issues and development activity <ExternalLink size={15}/></a>
  </div>
</section>;
