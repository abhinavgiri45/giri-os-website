/** Generate route-specific metadata and a compact semantic snapshot for crawlers. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(root, '../dist');
const site = 'https://giri-os.pages.dev';
const shared = 'Giri OS is an independent Debian-based operating system with the Giri Space desktop. A new way to experience computing.';
const routes = [
  ['/features', 'Giri OS features and validation status', 'Explore Giri Space, its X11 session, native engineering and current validation limits.', 'Giri OS features', 'The Genesis development build combines Debian 12, Linux 6.1, X11, Openbox and Picom. Several applications and install paths still need validation.'],
  ['/features/application-ecosystem', 'Giri OS application projects', 'Review the implementation and validation status of Giri Files, Store, Bridge, Mobile and other project applications.', 'Applications in development', 'The source contains several application projects. Giri Files opened in a VirtualBox live session; other application status varies.'],
  ['/products/giri-bridge', 'Giri Bridge development status | Giri OS', 'Giri Bridge source includes Windows application inspection and Wine integration code; broad runtime compatibility is not verified.', 'Giri Bridge', 'A project compatibility tool in development. Application and hardware compatibility is not guaranteed.'],
  ['/products/giri-mobile', 'Giri Mobile development status | Giri OS', 'Giri Mobile source includes APK handling and input mapping code; end-to-end runtime status is unverified.', 'Giri Mobile', 'An Android package and input integration project whose full runtime is not established by current evidence.'],
  ['/products/giri-store', 'Giri Store development status | Giri OS', 'Giri Store source includes catalog and APT/Flatpak backend code; end-to-end app installation is not verified.', 'Giri Store', 'A software catalog and package management project in development.'],
  ['/editions', 'Giri OS editions and availability', 'Giri OS does not currently publish separate validated editions or hardware requirements.', 'Giri OS availability', 'Genesis 0.1 is a development milestone. No public ISO download or tested edition matrix is available.'],
  ['/gallery', 'Giri OS evidence and visual gallery', 'Browse dated VirtualBox live-session captures and a clearly labelled GiriGlassKit Xvfb component test.', 'Giri OS evidence gallery', 'The gallery distinguishes booted live-session captures from CI component tests, branding assets and design previews.'],
  ['/downloads', 'Giri OS downloads and release status', 'There is no public Giri OS ISO download. Review the current validation and release status.', 'No public download yet', 'The M1.5 VM report verified BIOS and UEFI live boots, but not a completed disk install. The project readiness verdict is HOLD.'],
  ['/docs', 'Giri OS documentation', 'Browse Giri OS project notes and technical guides, and check their source context against the current validation status.', 'Giri OS documentation', 'Documentation describes project components and development. Read the current status page for newer test findings.'],
  ['/developers', 'Develop Giri OS', 'Find source, contribution guidance and current development validation gates.', 'Developer information', 'The OS repository contains Debian live-build configuration, desktop, native and application code. Component tests are not full release validation.'],
  ['/roadmap', 'Giri OS roadmap', 'See evidence-backed work, current release blockers, planned validation and long-term direction.', 'Giri OS roadmap', 'Milestones are grouped by completion, work in progress, planned gates and long-term vision; no delivery dates are promised.'],
  ['/changelog', 'Giri OS development log', 'Read the M1.5 VirtualBox findings; Genesis 0.1 is not a stable release or public beta.', 'Development log', 'BIOS and UEFI live sessions booted. Installer and security checks remain incomplete.'],
  ['/status', 'Giri OS development status', 'Current M1.5 status: BIOS and UEFI live boots verified; install, security fixes and physical hardware checks remain open.', 'Development status', 'The readiness verdict is HOLD. Review known defects and incomplete validation before evaluating the development image.'],
  ['/security', 'Giri OS security and privacy status', 'Review Linux account and PAM foundations alongside unresolved M1.5 security findings.', 'Security status', 'Live-session sudoers cleanup and account-switching findings remain release blockers. No absolute security guarantee is made.'],
  ['/about', 'About Giri OS', shared, 'About Giri OS', 'An independent Debian-based operating-system project exploring a clear desktop experience and native engineering.'],
  ['/desktop', 'Giri Space desktop environment | Giri OS', 'Explore Giri Space with dated VirtualBox live evidence and implementation status.', 'Giri Space', 'The current desktop uses X11, Openbox and Picom with a project shell, topbar, dock and launcher.'],
  ['/technology', 'Giri OS architecture and technology', 'Technical overview of Debian 12, Linux 6.1, X11, Openbox, Picom, Python and C/C++ project components.', 'Giri OS technical overview', 'Giri OS uses established Linux components and is not wholly written in C/C++. GiriGlassKit is an evolving C++/Qt component.'],
  ['/installation', 'Giri OS installation status and guide', 'BIOS and UEFI live boots are verified in VirtualBox; disk installation and persistence remain unverified.', 'Installation status', 'Calamares opened in a VM, but the install was blocked by available memory. No public ISO or checksum is available.'],
  ['/faq', 'Giri OS frequently asked questions', 'Answers about Giri OS, Giri Space, applications, hardware, installation and development.', 'Giri OS FAQ', shared],
];

function prerender() {
  const source = path.join(dist, 'index.html');
  if (!fs.existsSync(source)) throw new Error(`Built index not found: ${source}`);
  const base = fs.readFileSync(source, 'utf8');
  for (const [route, title, description, h1, summary] of routes) {
    const canonical = `${site}${route}`;
    let html = base
      .replace(/<title>.*?<\/title>/i, `<title>${title}</title>`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/i, `$1${description}$2`)
      .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/i, `$1${canonical}$2`)
      .replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/i, `$1${title}$2`)
      .replace(/(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/i, `$1${description}$2`)
      .replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/?>)/i, `$1${canonical}$2`)
      .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/?>)/i, `$1${title}$2`)
      .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/i, `$1${description}$2`)
      .replace(/(<meta\s+name="twitter:url"\s+content=")[^"]*("\s*\/?>)/i, `$1${canonical}$2`);
    const snapshot = `<noscript><main><h1>${h1}</h1><p>${summary}</p><nav><a href="/">Home</a> · <a href="/desktop">Giri Space</a> · <a href="/technology">Technology</a> · <a href="/installation">Installation</a> · <a href="/downloads">Downloads</a> · <a href="/faq">FAQ</a></nav></main></noscript>`;
    const routeSchema = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: canonical, isPartOf: { '@id': `${site}/#website` } })}</script>`;
    html = html.replace('<div id="root"></div>', `<div id="root"></div>${snapshot}${routeSchema}`);
    const output = path.join(dist, route.slice(1), 'index.html');
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, html, 'utf8');
    console.log(`[PRE-RENDER] ${route}`);
  }
  console.log(`Pre-rendered ${routes.length} route HTML files in dist/`);
}

prerender();
