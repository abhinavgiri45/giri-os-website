import React from 'react';
import { ArrowRight } from 'lucide-react';

const groups = [
  { title: 'Completed', note: 'Evidence-backed foundations', items: ['Debian 12 live-build image and BIOS/UEFI boot paths', 'VirtualBox M1.5 live boots under BIOS and UEFI', 'Giri Space shell, Openbox/Picom session and core desktop integration', 'Selected native C/C++ CI suites passed on the reported base commit'] },
  { title: 'In progress', note: 'Release blockers and stabilization', items: ['Close live-session sudoers cleanup and account-switching security findings', 'Fix Giri Files mount-list and sizing defects; investigate Control Center startup delay', 'Complete Calamares disk installation, first boot, authentication and persistence checks', 'Run physical hardware acceptance and publish an accurate supported-device matrix'] },
  { title: 'Planned', note: 'After current validation gates', items: ['Rebuild and validate a candidate after security fixes', 'Publish a release only after installation and hardware checks pass', 'Provide release notes and an exact checksum for the published image'] },
  { title: 'Long-term vision', note: 'Direction, not a delivery commitment', items: ['Continue developing a coherent Giri Space desktop and native system tools', 'Expand application integration and device coverage as validation allows', 'Improve accessibility, personalization and recovery workflows'] },
];

export const RoadmapPage: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => <section className="pt-28 pb-20">
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"><p className="text-xs font-semibold tracking-widest uppercase text-giri-blue dark:text-cyan-400">Development direction</p><h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-giri-text">Roadmap</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-giri-muted">This roadmap separates work that has evidence from release gates and longer-term direction. It does not promise dates.</p>
    <div className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-10">{groups.map(group => <section key={group.title} className="border-t-2 border-giri-blue pt-4"><p className="text-xs tracking-widest uppercase text-giri-muted">{group.note}</p><h2 className="mt-2 text-2xl font-bold text-giri-text">{group.title}</h2><ul className="mt-4 space-y-3">{group.items.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-giri-muted"><span className="text-giri-blue">•</span><span>{item}</span></li>)}</ul></section>)}</div>
    <button onClick={() => navigate('/status')} className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-giri-blue hover:underline">See current validation status <ArrowRight size={16}/></button>
  </div>
</section>;
