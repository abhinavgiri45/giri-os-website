import React from 'react';
import { ExternalLink } from 'lucide-react';

const apps = [
  { name: 'Giri Files', status: 'Opened in VirtualBox live session', detail: 'A project file manager is present and was opened from the live session. The M1.5 evidence records mount-list clutter and window sizing defects.' },
  { name: 'Giri Terminal', status: 'Project component', detail: 'A terminal utility is included in the project desktop. The M1.5 run did not provide a focused application validation report.' },
  { name: 'Giri Control Center', status: 'Launch issue recorded', detail: 'Control Center source and desktop integration exist. In M1.5 the window did not appear within the four-second capture period.' },
  { name: 'Giri Store', status: 'Implementation in development', detail: 'The repository contains a unified catalog with APT and Flatpak backend code. The current VM evidence does not verify end-to-end installation or updates.' },
  { name: 'Giri Bridge', status: 'Compatibility tooling in development', detail: 'The project contains Windows application analysis and Wine-related integration code. No compatibility guarantee or broad app test matrix is established here.' },
  { name: 'Giri Mobile', status: 'Compatibility tooling in development', detail: 'The project contains APK handling and input-mapping code. A working mobile runtime is not established by current release evidence.' },
];

export const ApplicationEcosystemPage: React.FC = () => <section className="pt-28 pb-20"><div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
  <p className="text-xs font-semibold tracking-widest uppercase text-giri-blue dark:text-cyan-400">Software and utilities</p><h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-giri-text">Applications in development</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-giri-muted">The Giri OS source contains several application projects. Their presence in source is not proof that each is finished or validated in an installed system.</p>
  <div className="mt-10 divide-y divide-giri-border border-y border-giri-border">{apps.map(app => <article key={app.name} className="py-6 grid md:grid-cols-[210px_220px_1fr] gap-3"><h2 className="font-semibold text-giri-text">{app.name}</h2><p className="text-xs font-medium text-giri-blue dark:text-cyan-400">{app.status}</p><p className="text-sm leading-6 text-giri-muted">{app.detail}</p></article>)}</div>
  <p className="mt-8 text-sm text-giri-muted">Read the <a className="text-giri-blue underline" href="/desktop">Giri Space overview</a> for current desktop evidence and the <a className="text-giri-blue underline" href="/status">validation status</a> for open findings.</p>
  <a href="https://github.com/abhinavgiri45/giri-os/tree/main" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-5 text-sm text-giri-blue hover:underline">Inspect the source repository <ExternalLink size={15}/></a>
</div></section>;
