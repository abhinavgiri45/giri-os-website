import React from 'react';
import { ArrowRight } from 'lucide-react';

const items = [
  ['Giri Space session', 'The current desktop session uses X11, Openbox and Picom with a Giri shell, topbar, dock and launcher. BIOS and UEFI live sessions were observed in VirtualBox.'],
  ['Native engineering', 'The project contains Python desktop components alongside C and C++ work, including hardware/system code and GiriGlassKit. Automated CI covers selected native components; complete installed-system behavior is still being validated.'],
  ['Applications', 'Giri Files opened in the latest VM evidence. Other named applications have source or integration code at differing stages; see their individual status notes before treating them as ready.'],
  ['Boot and installer', 'GRUB, ISOLINUX and Plymouth configuration is part of the live-build project. Calamares opened in a VM, but a complete disk installation was blocked and has not been verified.'],
  ['Graphics and fallback', 'Picom composites the X11 session. The native glass component has GLX and solid XRender paths; visual and rendering behavior depends on the compositor and graphics environment.'],
  ['Hardware scope', 'The project targets x86_64. Current runtime evidence covers VirtualBox BIOS and UEFI live boots; physical compatibility remains unverified.'],
];

export const FeaturesPage: React.FC = () => <section className="pt-28 pb-20"><div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
  <p className="text-xs font-semibold tracking-widest uppercase text-giri-blue dark:text-cyan-400">Product overview</p><h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-giri-text">Giri OS, by component</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-giri-muted">A technically grounded overview of the current Genesis development build. Each feature is described with the validation boundary visible.</p>
  <div className="mt-10 grid md:grid-cols-2 gap-x-12">{items.map(([title, text]) => <article key={title} className="py-6 border-t border-giri-border"><h2 className="text-xl font-semibold text-giri-text">{title}</h2><p className="mt-3 text-sm leading-6 text-giri-muted">{text}</p></article>)}</div>
  <div className="mt-10 flex flex-wrap gap-5 text-sm"><a className="inline-flex items-center gap-2 text-giri-blue hover:underline" href="/desktop">Explore Giri Space <ArrowRight size={15}/></a><a className="inline-flex items-center gap-2 text-giri-blue hover:underline" href="/technology">Read the technical overview <ArrowRight size={15}/></a><a className="inline-flex items-center gap-2 text-giri-blue hover:underline" href="/status">See validation status <ArrowRight size={15}/></a></div>
</div></section>;
