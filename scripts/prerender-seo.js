import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const SITE_ORIGIN = 'https://giri-os.pages.dev';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;

const BASE_ENTITIES = [
  {
    '@type': 'Person',
    '@id': `${SITE_ORIGIN}/#abhinav-giri`,
    name: 'Abhinav Giri',
    jobTitle: 'Founder & Lead Architect',
    url: `${SITE_ORIGIN}/about`,
    sameAs: ['https://github.com/abhinavgiri45'],
    worksFor: { '@id': `${SITE_ORIGIN}/#organization` },
  },
  {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'Giri OS',
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/logo/giri-os-icon.png`,
    founder: { '@id': `${SITE_ORIGIN}/#abhinav-giri` },
    sameAs: [
      'https://github.com/abhinavgiri45/giri-os',
      'https://github.com/abhinavgiri45/giri-os-website',
    ],
    description:
      'Independent open-source engineering project building Giri OS, a Debian 12-based Linux desktop operating system featuring Giri Space and Giri GlassKit.',
  },
  {
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    url: `${SITE_ORIGIN}/`,
    name: 'Giri OS',
    description: 'Official website for Giri OS — A new way to experience computing.',
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  },
  {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_ORIGIN}/#software`,
    name: 'Giri OS',
    operatingSystem: 'Debian 12 Bookworm (Linux 6.1 LTS, x86_64)',
    applicationCategory: 'OperatingSystem',
    softwareVersion: '0.1 Genesis (Active Stabilization)',
    license: 'https://www.gnu.org/licenses/gpl-3.0.html',
    author: { '@id': `${SITE_ORIGIN}/#abhinav-giri` },
    url: `${SITE_ORIGIN}/`,
    downloadUrl: `${SITE_ORIGIN}/downloads`,
    screenshot: `${SITE_ORIGIN}/screenshots/os/giri-space-desktop.webp`,
    description:
      'Giri OS is an independently engineered, Debian-based Linux desktop operating system featuring the Giri Space desktop environment and an open application ecosystem.',
  },
];

const ROUTES = [
  {
    path: '/features',
    label: 'Features',
    title: 'Features & Architecture Matrix — Giri OS',
    description:
      'Inspect every verified Giri OS subsystem across Giri Space, Phase 2 C17/C++20/Qt 6 GlassKit, Giri Store, experimental compatibility tools, and Debian live-build.',
    keywords: 'Giri OS features, Giri Space, Giri GlassKit, libgirihw, Debian 12 desktop architecture',
  },
  {
    path: '/features/application-ecosystem',
    label: 'Application Ecosystem',
    title: 'Application Ecosystem — Giri OS',
    description:
      'Explore Giri Store (Debian APT + Flatpak), experimental Giri Bridge Wine prefixes, and early-stage Giri Mobile Waydroid research.',
    keywords: 'Giri Store, Giri Bridge, Giri Mobile, Linux app ecosystem, APT Flatpak Wine',
  },
  {
    path: '/products/giri-store',
    label: 'Giri Store',
    title: 'Giri Store — Unified APT & Flatpak Catalog | Giri OS',
    description:
      'Giri Store provides a quiet graphical front-end for native Debian APT packages and Flatpak applications without promotional clutter or telemetry.',
    keywords: 'Giri Store, Linux software center, Debian APT GUI, Flatpak installer',
  },
  {
    path: '/products/giri-bridge',
    label: 'Giri Bridge',
    title: 'Giri Bridge — Wine Prefix Manager | Giri OS',
    description:
      'Experimental Wine compatibility manager creating isolated Windows .exe and .msi application prefixes with automatic Giri Launcher integration.',
    keywords: 'Giri Bridge, Linux Wine manager, DXVK Windows compatibility, Giri OS',
  },
  {
    path: '/products/giri-mobile',
    label: 'Giri Mobile',
    title: 'Giri Mobile — Android Integration Prototype | Giri OS',
    description:
      'Early Waydroid-oriented Android app integration and desktop input-mapping prototype under research — currently inactive on Debian 12 live ISO builds.',
    keywords: 'Giri Mobile, Waydroid research, Linux Android container prototype, Giri OS',
  },
  {
    path: '/editions',
    label: 'Editions',
    title: 'Editions & Build Targets — Giri OS',
    description:
      'Compare the Giri OS 0.1 Genesis Desktop stabilization target, Phase 2 native C17/Qt 6 developer tree, and planned minimal builds.',
    keywords: 'Giri OS editions, Linux desktop targets, Debian 12 x86_64',
  },
  {
    path: '/gallery',
    label: 'Gallery',
    title: 'Visual Gallery & Wallpapers — Giri OS',
    description:
      'Browse authentic Giri Space desktop screenshots, application interfaces, boot assets, and official wallpapers captured from real builds.',
    keywords: 'Giri OS screenshots, Giri Space gallery, Giri Horizon wallpaper, Giri Quantum',
  },
  {
    path: '/downloads',
    label: 'Downloads',
    title: 'Get Giri OS — Pre-Release Status & Source Testing',
    description:
      'Giri OS 0.1 Genesis is currently in active stabilization. Review hardware targets, release blockers, and inspect source builds from GitHub.',
    keywords: 'download Giri OS, Giri OS ISO status, Debian 12 live-build, QEMU Linux testing',
  },
  {
    path: '/docs',
    label: 'Documentation',
    title: 'Documentation & Engineering Guides — Giri OS',
    description:
      'Technical documentation covering Giri Space shortcuts, live-build internals, Calamares installation flow, GRUB2/Plymouth boot, and contribution workflow.',
    keywords: 'Giri OS docs, Linux live-build documentation, Calamares guide, Openbox keyboard shortcuts',
  },
  {
    path: '/developers',
    label: 'Developers',
    title: 'Developer Portal — Build, Native Stack & Contribute | Giri OS',
    description:
      'Build Giri OS Debian live images and compile the standalone Phase 2 C17, C++20, Qt 6, and CMake engineering workspace directly from source.',
    keywords: 'Giri OS developers, C17 libgirihw, C++20 Qt 6 GlassKit, CMake, Debian live-build',
  },
  {
    path: '/roadmap',
    label: 'Roadmap',
    title: 'Development Roadmap & Milestones — Giri OS',
    description:
      'Honest milestone tracking across Debian 12 live-build foundations, Genesis 0.1 stabilization blockers, Phase 2 native libraries, and future Wayland research.',
    keywords: 'Giri OS roadmap, OS development milestones, Genesis 0.1 stabilization',
  },
  {
    path: '/changelog',
    label: 'Changelog',
    title: 'Engineering Changelog — Giri OS',
    description:
      'Chronological engineering log documenting Genesis 0.1 bootloader fixes, session crash recovery, and Phase 2 C17/Qt 6 native foundations.',
    keywords: 'Giri OS changelog, release engineering notes, Git commits',
  },
  {
    path: '/status',
    label: 'Status',
    title: 'Subsystem Maturity & Development Status — Giri OS',
    description:
      'Transparent component-by-component readiness matrix and verified Git commits from github.com/abhinavgiri45/giri-os.',
    keywords: 'Giri OS status, subsystem readiness, Genesis 0.1 blockers',
  },
  {
    path: '/security',
    label: 'Security',
    title: 'Security, Privacy & Vulnerability Reporting — Giri OS',
    description:
      'Zero forced telemetry architecture, GPL-3.0-or-later open auditability, PolicyKit privilege boundaries, and GitHub Security Advisory reporting.',
    keywords: 'Giri OS security, privacy Linux OS, GPL-3.0, GitHub Security Advisories',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About Giri OS — Vision, Philosophy & Architecture',
    description:
      'Learn why Giri OS exists, its dark calm computing philosophy, Debian + Linux 6.1 LTS engineering foundation, and project leadership under Founder & Lead Architect Abhinav Giri.',
    keywords: 'About Giri OS, Abhinav Giri Founder & Lead Architect, calm computing OS philosophy',
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function prerender() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build before prerender-seo.js.');
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

  for (const route of ROUTES) {
    const canonical = `${SITE_ORIGIN}${route.path}`;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        ...BASE_ENTITIES,
        {
          '@type': 'WebPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: route.title,
          description: route.description,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          about: { '@id': `${SITE_ORIGIN}/#software` },
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: route.label, item: canonical },
            ],
          },
        },
      ],
    };

    const fallbackHtml = `<!-- GIRI_SSR_FALLBACK_START -->
      <div style="max-width:920px;margin:0 auto;padding:64px 24px;font-family:Inter,system-ui,sans-serif;">
        <p style="font-family:monospace;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;margin:0 0 12px;">Giri OS · ${escapeHtml(route.label)}</p>
        <h1 style="font-size:36px;line-height:1.15;margin:0 0 16px;">${escapeHtml(route.title)}</h1>
        <p style="font-size:18px;line-height:1.6;margin:0 0 24px;">${escapeHtml(route.description)}</p>
        <p style="font-size:14px;"><a href="/">Return to Giri OS Overview</a> · <a href="https://github.com/abhinavgiri45/giri-os">Source on GitHub</a></p>
      </div>
    <!-- GIRI_SSR_FALLBACK_END -->`;

    let html = baseHtml;
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    );
    html = html.replace(
      /<meta name="keywords" content="[^"]*"\s*\/?>/,
      `<meta name="keywords" content="${escapeAttr(route.keywords)}" />`
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${escapeAttr(canonical)}" />`
    );
    html = html.replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${escapeAttr(canonical)}" />`
    );
    html = html.replace(
      /<meta property="og:image" content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
    );
    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n    </script>`
    );
    html = html.replace(
      /<!-- GIRI_SSR_FALLBACK_START -->[\s\S]*?<!-- GIRI_SSR_FALLBACK_END -->/,
      fallbackHtml
    );

    const outDir = path.join(distDir, route.path.slice(1));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  console.log(`[prerender-seo] Pre-rendered ${ROUTES.length} routes successfully.`);
}

prerender();
