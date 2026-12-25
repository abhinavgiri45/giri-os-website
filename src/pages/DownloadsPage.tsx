import React from 'react';
import { AlertTriangle, ExternalLink } from 'lucide-react';

export const DownloadsPage: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => <section className="pt-28 pb-20">
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <p className="text-xs font-semibold tracking-widest uppercase text-giri-blue dark:text-cyan-400">Genesis 0.1</p>
    <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-giri-text">Downloads</h1>
    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-giri-muted">There is no public Giri OS ISO download at this time. The current project image is a development candidate and the disk-install, first-boot and persistence path has not passed end-to-end validation.</p>
    <div className="mt-9 p-6 sm:p-8 border border-amber-500/40 bg-amber-500/10 rounded-xl flex gap-4"><AlertTriangle className="w-6 h-6 text-amber-500 shrink-0"/><div><h2 className="text-lg font-semibold text-giri-text">Not ready for public beta</h2><p className="mt-2 text-sm leading-6 text-giri-muted">The M1.5 report confirms BIOS and UEFI live boots in VirtualBox. Calamares opened, but installation stopped at its memory check. The project verdict is HOLD. No published release checksum is offered here; an older candidate hash would not be valid for the tested image.</p></div></div>
    <h2 className="mt-12 text-2xl font-bold text-giri-text">Follow release updates</h2>
    <p className="mt-3 text-sm leading-6 text-giri-muted">When a release is ready, check its exact version, supported hardware, installation notes and checksum on the official GitHub Releases page. The development team can also share progress and future release information through the official Instagram profile.</p>
    <div className="mt-5 flex flex-wrap gap-3"><a href="https://github.com/abhinavgiri45/giri-os/releases" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-3 rounded-md bg-giri-blue text-white text-sm font-semibold">GitHub Releases <ExternalLink size={15}/></a><a href="https://www.instagram.com/giri.os.official/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-giri-border text-sm font-semibold text-giri-text">@giri.os.official <ExternalLink size={15}/></a><button onClick={() => navigate('/installation')} className="px-4 py-3 rounded-md border border-giri-border text-sm font-semibold text-giri-text">Installation status</button></div>
  </div>
</section>;
