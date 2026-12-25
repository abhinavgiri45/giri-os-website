import React from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

type Topic = 'desktop' | 'technology' | 'installation' | 'faq';
const topics: Record<Topic, { eyebrow: string; title: string; intro: string }> = {
  desktop: { eyebrow: 'Giri Space', title: 'A desktop shaped around the everyday', intro: 'Giri Space is the desktop environment developed for Giri OS. Its current session combines a Python shell with X11, Openbox and Picom, plus a topbar, dock and app launcher.' },
  technology: { eyebrow: 'Under the hood', title: 'A Linux system, assembled in the open', intro: 'Giri OS builds on Debian GNU/Linux 12 (Bookworm). Its current 0.1 Genesis image uses Linux 6.1 and an X11 session; project components use more than one implementation language.' },
  installation: { eyebrow: 'Try the system', title: 'Installation status and preparation', intro: 'Giri OS 0.1 Genesis is in active development and is not ready for public beta. BIOS and UEFI live sessions have booted in VirtualBox; disk installation and persistence remain unverified.' },
  faq: { eyebrow: 'Help', title: 'Frequently asked questions', intro: 'A concise guide to the current state of Giri OS, where to find source, and how to follow its development.' },
};

export const ReferencePage: React.FC<{ topic: Topic }> = ({ topic }) => {
  const copy = topics[topic];
  const heading = (label: string) => <h2 className="text-2xl sm:text-3xl font-bold text-giri-text mt-14 mb-5">{label}</h2>;
  const evidence = (src: string, alt: string, caption: string) => <figure className="my-7"><img src={src} alt={alt} loading="lazy" decoding="async" className="w-full h-auto rounded-xl border border-giri-border" /><figcaption className="mt-2 text-xs text-giri-muted">{caption}</figcaption></figure>;
  return <article className="pt-28 pb-20"><div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <p className="text-xs font-semibold tracking-widest uppercase text-giri-blue dark:text-cyan-400">{copy.eyebrow}</p>
    <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-giri-text">{copy.title}</h1>
    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-giri-muted">{copy.intro}</p>

    {topic === 'desktop' && <>
      {evidence('/images/evidence/giri-space-live-uefi.png', 'Giri Space desktop captured in a VirtualBox UEFI live session, showing the topbar, wallpaper and dock.', 'Live session evidence · VirtualBox UEFI · 25 December 2026 · 1280 × 800')}
      {heading('One workspace, several entry points')}
      <p className="text-giri-muted leading-7">The topbar places session and system indicators above the workspace. The dock keeps frequent launch targets visible. Giri Launch provides an application entry point, while Openbox manages application windows and Picom supplies the X11 compositor. These pieces are packaged together as the Giri Space session rather than a new display server.</p>
      <div className="grid md:grid-cols-2 gap-6 mt-7">
        <section className="border-t border-giri-border pt-4"><h3 className="font-semibold text-giri-text">Window and workspace</h3><p className="mt-2 text-sm leading-6 text-giri-muted">Openbox is the window manager. The shell supplies desktop chrome and session controls. Resolution adaptation and multi-monitor behavior still need broader hardware validation.</p></section>
        <section className="border-t border-giri-border pt-4"><h3 className="font-semibold text-giri-text">Controls and session</h3><p className="mt-2 text-sm leading-6 text-giri-muted">Lock, logout and power actions are wired through Linux session and system tools in the source. A current VM security audit found account-switching and live-session cleanup defects that must be resolved before release.</p></section>
      </div>
      {evidence('/images/evidence/giri-files-live-bios.png', 'Giri Files open in the Giri OS BIOS VirtualBox live session.', 'Giri Files · live BIOS VM capture · 25 December 2026. The evidence report records sidebar mount clutter and a window sizing defect.')}
      {heading('Applications: current evidence')}
      <ul className="space-y-3 text-sm text-giri-muted leading-6">
        <li><strong className="text-giri-text">Giri Files:</strong> the file manager was opened in the live VM. The captured build has known mount-list and sizing issues.</li>
        <li><strong className="text-giri-text">Giri Terminal:</strong> a terminal is part of the desktop environment. No current application-specific capture is presented here.</li>
        <li><strong className="text-giri-text">Giri Control Center:</strong> included in the project, but the M1.5 capture records that its window did not appear within four seconds. Treat its live integration as incomplete.</li>
        <li><strong className="text-giri-text">Giri Store, Giri Welcome and recovery tools:</strong> project code/configuration exists, but this VM evidence does not verify their end-to-end operation.</li>
      </ul>
    </>}

    {topic === 'technology' && <>
      {heading('System layers')}
      <div className="space-y-0 border-y border-giri-border">
        {[
          ['Distribution and boot', 'Debian 12 Bookworm, assembled with live-build. The project config includes GRUB and ISOLINUX boot paths, Plymouth branding and Calamares integration.'],
          ['Kernel and graphics session', 'The tested image reports Linux 6.1.0-59-amd64. Xorg hosts an Openbox session with Picom; this is not a custom kernel or a replacement for X11.'],
          ['Giri Space shell', 'The desktop shell and several utilities are Python/Tk based. Openbox handles window management; system components provide services such as login, networking and audio.'],
          ['Native components', 'The repository also contains C/C++ projects, including an account switcher. Their presence does not mean the operating system is wholly written in C or C++, and individual components have separate runtime validation.'],
          ['Packaging and build', 'Debian packages and configuration are assembled through live-build scripts and hooks. CI and project tests cover selected components; a passing component test is not proof of a complete installed-system release.'],
        ].map(([title, text]) => <div key={title} className="grid md:grid-cols-[220px_1fr] gap-3 py-5 border-b border-giri-border last:border-0"><h3 className="font-semibold text-giri-text">{title}</h3><p className="text-sm leading-6 text-giri-muted">{text}</p></div>)}
      </div>
      {heading('GiriGlassKit')}
      <p className="text-sm leading-6 text-giri-muted">GiriGlassKit is the project’s C++/Qt library for shared glass surfaces, theme tokens and compositor-aware rendering. Its source describes translucent ARGB windows, blur on the GLX path and a solid XRender fallback for constrained graphics. The code also defines surface levels, from light background overlays to opaque content panels. These are implementation targets, not a claim that every effect is active on every device.</p>
      {evidence('/images/evidence/giri-glasskit-xvfb-validation.png', 'GiriGlassKit visual test window showing surface levels and X11 compositor telemetry over a test backdrop.', 'GiriGlassKit CI visual capture · Debian 12 Xvfb/GLX · 1920 × 1080. This is a controlled component test, not a screenshot of a booted Giri OS image.')}
      <p className="text-sm leading-6 text-giri-muted">Project reports record native C/C++ tests passing in Debian CI, while also documenting compositor detection and GLX synchronization issues. Picom and X11 behavior can differ by graphics driver; the project’s XRender/solid fallback is part of that design. No benchmark or hardware performance claim is made here.</p>
      {heading('Applications and integration')}
      <p className="text-sm leading-6 text-giri-muted">Giri Files was opened in the M1.5 VM. Giri Store has APT and Flatpak backend code in the repository, and Giri Bridge and Giri Mobile contain compatibility tooling, but the M1.5 run is not end-to-end proof of those experiences. The M1.5 capture records a delayed Control Center launch. See the <a className="underline text-giri-blue" href="/gallery">evidence gallery</a> and <a className="underline text-giri-blue" href="/security">security notes</a> for boundaries.</p>
    </>}

    {topic === 'installation' && <>
      {evidence('/images/evidence/calamares-live-bios-welcome.png', 'Branded Calamares welcome screen opened in a Giri OS BIOS VirtualBox live session.', 'Calamares welcome screen · VirtualBox BIOS live session · 25 December 2026. The installation could not proceed because the host lacked the installer RAM threshold.')}
      {heading('What has and has not been tested')}
      <p className="text-sm leading-6 text-giri-muted">The M1.5 evidence records successful live desktop boots in VirtualBox under both BIOS and UEFI. Calamares opened, but the disk-install flow was blocked by available memory. Installed first boot, login, disk persistence and physical hardware were not verified. No public ISO download or published checksum is available from this evidence set.</p>
      {heading('If you are evaluating a local image')}
      <ol className="list-decimal pl-5 space-y-3 text-sm leading-6 text-giri-muted"><li>Obtain an ISO only from a project-maintainer-provided source. The website does not currently distribute one.</li><li>Compare its SHA-256 only with a checksum published for that exact ISO by the maintainers. Do not reuse an older candidate hash.</li><li>Write the image to removable media with a trusted imaging tool, or attach it to a disposable virtual machine. Back up data before changing partition tables.</li><li>Boot a live session first. Inspect hardware, networking and display behavior; do not assume that a visible installer has completed a successful install.</li><li>Use Calamares only for testing on a disposable disk while the install and persistence path remains unvalidated.</li></ol>
      {heading('Current hardware evidence')}
      <p className="text-sm leading-6 text-giri-muted">The evidence index records VirtualBox 7.2.24 BIOS and UEFI live sessions on a host with VT-x. Physical hardware validation is explicitly blocked. The installer could not proceed because Calamares required at least 2 GiB usable memory and the host did not have enough free memory. No minimum or recommended hardware requirements are published here.</p>
    </>}

    {topic === 'faq' && <div className="mt-8 divide-y divide-giri-border border-y border-giri-border">{[
      ['What is Giri OS?', 'An independent Linux distribution built on Debian 12, with the Giri Space desktop environment.'],
      ['Is it Linux-based?', 'Yes. The tested image is Debian GNU/Linux 12 and uses the Linux 6.1.0-59-amd64 kernel.'],
      ['Which architecture does it support?', 'The project targets x86_64 (AMD64). Other architectures are not established by the evidence reviewed here.'],
      ['What is Giri Space?', 'Giri OS’s desktop environment, currently built around an X11 session with Openbox, Picom and a Python shell.'],
      ['Which applications are included?', 'The project includes or develops Giri Files, Terminal, Store and Control Center among other utilities. Their completion and live validation vary; see the desktop page for specifics.'],
      ['What hardware does it support?', 'BIOS and UEFI live boots were observed in VirtualBox. Physical hardware coverage and installer requirements are not yet verified.'],
      ['How can I install it?', 'There is no public download on this site. Calamares opened in the VM, but the install flow was blocked before completion.'],
      ['Is it suitable for everyday computing?', 'That has not been established. The project is not ready for public beta and has unresolved VM findings.'],
      ['Where can I report bugs or contribute?', 'Use the issues and contribution guidance in the <a href="https://github.com/abhinavgiri45/giri-os" target="_blank" rel="noopener noreferrer">Giri OS source repository</a>.'],
      ['Where is the source code?', 'The operating-system source is on GitHub at abhinavgiri45/giri-os.'],
      ['How can I follow development?', 'Visit the source repository and the official <a href="https://www.instagram.com/giri.os.official/" target="_blank" rel="noopener noreferrer">@giri.os.official Instagram profile</a>.'],
    ].map(([q, a]) => <details key={q} className="group py-5"><summary className="cursor-pointer list-none font-semibold text-giri-text">{q}<span className="float-right text-giri-blue">+</span></summary><p className="mt-3 text-sm leading-6 text-giri-muted" dangerouslySetInnerHTML={{ __html: a }} /></details>)}</div>}

    <div className="mt-14 flex flex-wrap gap-5 text-sm"><a href="https://github.com/abhinavgiri45/giri-os" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-giri-blue hover:underline">Source repository <ExternalLink size={15}/></a><a href="https://www.instagram.com/giri.os.official/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-giri-blue hover:underline">Follow @giri.os.official <ArrowUpRight size={15}/></a></div>
  </div></article>;
};
