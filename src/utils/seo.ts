import { HOME_FAQS } from '../data/faqs';

export const SITE_ORIGIN = 'https://giri-os.pages.dev';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;

export interface RouteSeoConfig {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  schema: Record<string, unknown>;
}

const PERSON_REF = { '@id': `${SITE_ORIGIN}/#abhinav-giri` };
const ORG_REF = { '@id': `${SITE_ORIGIN}/#organization` };
const WEBSITE_REF = { '@id': `${SITE_ORIGIN}/#website` };
const SOFTWARE_REF = { '@id': `${SITE_ORIGIN}/#software` };

const BASE_ENTITIES = [
  {
    '@type': 'Person',
    '@id': `${SITE_ORIGIN}/#abhinav-giri`,
    name: 'Abhinav Giri',
    jobTitle: 'Founder & Lead Architect',
    url: `${SITE_ORIGIN}/about`,
    sameAs: ['https://github.com/abhinavgiri45'],
    worksFor: ORG_REF,
  },
  {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'Giri OS',
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/logo/giri-os-icon.png`,
    founder: PERSON_REF,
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
    publisher: ORG_REF,
  },
  {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_ORIGIN}/#software`,
    name: 'Giri OS',
    operatingSystem: 'Debian 12 Bookworm (Linux 6.1 LTS, x86_64)',
    applicationCategory: 'OperatingSystem',
    softwareVersion: '0.1 Genesis (Active Stabilization)',
    license: 'https://www.gnu.org/licenses/gpl-3.0.html',
    author: PERSON_REF,
    url: `${SITE_ORIGIN}/`,
    downloadUrl: `${SITE_ORIGIN}/downloads`,
    screenshot: `${SITE_ORIGIN}/screenshots/os/giri-space-desktop.webp`,
    description:
      'Giri OS is an independently engineered, Debian-based Linux desktop operating system featuring the Giri Space desktop environment and an open application ecosystem.',
  },
];

function makeSubpageSchema(path: string, title: string, description: string, breadcrumbLabel: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...BASE_ENTITIES,
      {
        '@type': 'WebPage',
        '@id': `${SITE_ORIGIN}${path}#webpage`,
        url: `${SITE_ORIGIN}${path}`,
        name: title,
        description,
        isPartOf: WEBSITE_REF,
        about: SOFTWARE_REF,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: breadcrumbLabel, item: `${SITE_ORIGIN}${path}` },
          ],
        },
      },
    ],
  };
}

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': {
    path: '/',
    title: 'Giri OS — A New Way to Experience Computing',
    description:
      'Giri OS is an independently engineered, Debian 12-based Linux desktop operating system featuring the Giri Space desktop environment, Giri GlassKit, and an open application ecosystem.',
    keywords: 'Giri OS, Linux desktop operating system, Debian 12 Bookworm, Giri Space, Giri GlassKit, open source OS',
    ogImage: DEFAULT_OG_IMAGE,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        ...BASE_ENTITIES,
        {
          '@type': 'WebPage',
          '@id': `${SITE_ORIGIN}/#webpage`,
          url: `${SITE_ORIGIN}/`,
          name: 'Giri OS — A New Way to Experience Computing',
          isPartOf: WEBSITE_REF,
          about: SOFTWARE_REF,
          description:
            'Official product and engineering site for Giri OS — an independently engineered, Debian-based Linux desktop operating system.',
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_ORIGIN}/#faq`,
          mainEntity: HOME_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    },
  },
  '/features': {
    path: '/features',
    title: 'Features & Architecture Matrix — Giri OS',
    description:
      'Inspect every verified Giri OS subsystem across Giri Space, Phase 2 C17/C++20/Qt 6 GlassKit, Giri Store, experimental compatibility tools, and Debian live-build.',
    keywords: 'Giri OS features, Giri Space, Giri GlassKit, libgirihw, Debian 12 desktop architecture',
    schema: makeSubpageSchema('/features', 'Features & Architecture Matrix — Giri OS', 'Verified subsystem maturity across Giri OS.', 'Features'),
  },
  '/features/application-ecosystem': {
    path: '/features/application-ecosystem',
    title: 'Application Ecosystem — Giri OS',
    description:
      'Explore Giri Store (Debian APT + Flatpak), experimental Giri Bridge Wine prefixes, and early-stage Giri Mobile Waydroid research.',
    keywords: 'Giri Store, Giri Bridge, Giri Mobile, Linux app ecosystem, APT Flatpak Wine',
    schema: makeSubpageSchema('/features/application-ecosystem', 'Application Ecosystem — Giri OS', 'Software delivery and compatibility layers in Giri OS.', 'Application Ecosystem'),
  },
  '/products/giri-store': {
    path: '/products/giri-store',
    title: 'Giri Store — Unified APT & Flatpak Catalog | Giri OS',
    description:
      'Giri Store provides a quiet graphical front-end for native Debian APT packages and Flatpak applications without promotional clutter or telemetry.',
    keywords: 'Giri Store, Linux software center, Debian APT GUI, Flatpak installer',
    schema: makeSubpageSchema('/products/giri-store', 'Giri Store — Giri OS', 'Unified native package discovery for Giri OS.', 'Giri Store'),
  },
  '/products/giri-bridge': {
    path: '/products/giri-bridge',
    title: 'Giri Bridge — Wine Prefix Manager | Giri OS',
    description:
      'Experimental Wine compatibility manager creating isolated Windows .exe and .msi application prefixes with automatic Giri Launcher integration.',
    keywords: 'Giri Bridge, Linux Wine manager, DXVK Windows compatibility, Giri OS',
    schema: makeSubpageSchema('/products/giri-bridge', 'Giri Bridge — Giri OS', 'Experimental Wine compatibility utility in Giri OS.', 'Giri Bridge'),
  },
  '/products/giri-mobile': {
    path: '/products/giri-mobile',
    title: 'Giri Mobile — Android Integration Prototype | Giri OS',
    description:
      'Early Waydroid-oriented Android app integration and desktop input-mapping prototype under research — currently inactive on Debian 12 live ISO builds.',
    keywords: 'Giri Mobile, Waydroid research, Linux Android container prototype, Giri OS',
    schema: makeSubpageSchema('/products/giri-mobile', 'Giri Mobile — Giri OS', 'Experimental Android compatibility research track.', 'Giri Mobile'),
  },
  '/editions': {
    path: '/editions',
    title: 'Editions & Build Targets — Giri OS',
    description:
      'Compare the Giri OS 0.1 Genesis Desktop stabilization target, Phase 2 native C17/Qt 6 developer tree, and planned minimal builds.',
    keywords: 'Giri OS editions, Linux desktop targets, Debian 12 x86_64',
    schema: makeSubpageSchema('/editions', 'Editions & Build Targets — Giri OS', 'System configurations and engineering build targets for Giri OS.', 'Editions'),
  },
  '/gallery': {
    path: '/gallery',
    title: 'Visual Gallery & Wallpapers — Giri OS',
    description:
      'Browse authentic Giri Space desktop screenshots, application interfaces, boot assets, and official wallpapers captured from real builds.',
    keywords: 'Giri OS screenshots, Giri Space gallery, Giri Horizon wallpaper, Giri Quantum',
    schema: makeSubpageSchema('/gallery', 'Visual Gallery & Wallpapers — Giri OS', 'Authentic screenshots and wallpapers from Giri OS.', 'Gallery'),
  },
  '/downloads': {
    path: '/downloads',
    title: 'Get Giri OS — Pre-Release Status & Source Testing',
    description:
      'Giri OS 0.1 Genesis is currently in active stabilization. Review hardware targets, release blockers, and inspect source builds from GitHub.',
    keywords: 'download Giri OS, Giri OS ISO status, Debian 12 live-build, QEMU Linux testing',
    schema: makeSubpageSchema('/downloads', 'Get Giri OS — Pre-Release Status & Source Testing', 'Transparent ISO release status and source inspection instructions.', 'Downloads'),
  },
  '/docs': {
    path: '/docs',
    title: 'Documentation & Engineering Guides — Giri OS',
    description:
      'Technical documentation covering Giri Space shortcuts, live-build internals, Calamares installation flow, GRUB2/Plymouth boot, and contribution workflow.',
    keywords: 'Giri OS docs, Linux live-build documentation, Calamares guide, Openbox keyboard shortcuts',
    schema: makeSubpageSchema('/docs', 'Documentation — Giri OS', 'Technical manuals and engineering references for Giri OS.', 'Documentation'),
  },
  '/developers': {
    path: '/developers',
    title: 'Developer Portal — Build, Native Stack & Contribute | Giri OS',
    description:
      'Build Giri OS Debian live images and compile the standalone Phase 2 C17, C++20, Qt 6, and CMake engineering workspace directly from source.',
    keywords: 'Giri OS developers, C17 libgirihw, C++20 Qt 6 GlassKit, CMake, Debian live-build',
    schema: makeSubpageSchema('/developers', 'Developer Portal — Giri OS', 'Repository architecture and build instructions for contributors.', 'Developers'),
  },
  '/roadmap': {
    path: '/roadmap',
    title: 'Development Roadmap & Milestones — Giri OS',
    description:
      'Honest milestone tracking across Debian 12 live-build foundations, Genesis 0.1 stabilization blockers, Phase 2 native libraries, and future Wayland research.',
    keywords: 'Giri OS roadmap, OS development milestones, Genesis 0.1 stabilization',
    schema: makeSubpageSchema('/roadmap', 'Development Roadmap — Giri OS', 'Honest development milestones for Giri OS.', 'Roadmap'),
  },
  '/changelog': {
    path: '/changelog',
    title: 'Engineering Changelog — Giri OS',
    description:
      'Chronological engineering log documenting Genesis 0.1 bootloader fixes, session crash recovery, and Phase 2 C17/Qt 6 native foundations.',
    keywords: 'Giri OS changelog, release engineering notes, Git commits',
    schema: makeSubpageSchema('/changelog', 'Changelog — Giri OS', 'Development history and verified engineering changes.', 'Changelog'),
  },
  '/status': {
    path: '/status',
    title: 'Subsystem Maturity & Development Status — Giri OS',
    description:
      'Transparent component-by-component readiness matrix and verified Git commits from github.com/abhinavgiri45/giri-os.',
    keywords: 'Giri OS status, subsystem readiness, Genesis 0.1 blockers',
    schema: makeSubpageSchema('/status', 'Subsystem Status — Giri OS', 'Component readiness and commit ledger.', 'Status'),
  },
  '/security': {
    path: '/security',
    title: 'Security, Privacy & Vulnerability Reporting — Giri OS',
    description:
      'Zero forced telemetry architecture, GPL-3.0-or-later open auditability, PolicyKit privilege boundaries, and GitHub Security Advisory reporting.',
    keywords: 'Giri OS security, privacy Linux OS, GPL-3.0, GitHub Security Advisories',
    schema: makeSubpageSchema('/security', 'Security & Privacy — Giri OS', 'Security architecture and disclosure workflow for Giri OS.', 'Security'),
  },
  '/about': {
    path: '/about',
    title: 'About Giri OS — Vision, Philosophy & Architecture',
    description:
      'Learn why Giri OS exists, its dark calm computing philosophy, Debian + Linux 6.1 LTS engineering foundation, and project leadership under Founder & Lead Architect Abhinav Giri.',
    keywords: 'About Giri OS, Abhinav Giri Founder & Lead Architect, calm computing OS philosophy',
    schema: makeSubpageSchema('/about', 'About Giri OS', 'Project mission, architecture principles, and open-source leadership.', 'About'),
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function updatePageSeo(rawPath: string) {
  const cleanPath = rawPath.split('#')[0] || '/';
  const normalized = cleanPath !== '/' && cleanPath.endsWith('/') ? cleanPath.slice(0, -1) : cleanPath;
  const matched = ROUTE_SEO[normalized];
  const isNotFound = !matched;
  const config = matched || ROUTE_SEO['/'];
  const ogImg = config.ogImage || DEFAULT_OG_IMAGE;

  if (isNotFound) {
    document.title = 'Page Not Found — Giri OS';
    setMetaTag('name', 'robots', 'noindex, nofollow');
    setMetaTag('name', 'description', 'Requested path does not exist on the official Giri OS website.');
    setMetaTag('property', 'og:title', 'Page Not Found — Giri OS');
    setMetaTag('property', 'og:description', 'Requested path does not exist on the official Giri OS website.');
    setMetaTag('property', 'og:image', ogImg);
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (existingCanonical) existingCanonical.remove();
  } else {
    const canonicalUrl = `${SITE_ORIGIN}${normalized === '/' ? '/' : normalized}`;
    document.title = config.title;
    setMetaTag('name', 'robots', 'index, follow');
    setMetaTag('name', 'description', config.description);
    setMetaTag('name', 'keywords', config.keywords);
    setMetaTag('property', 'og:title', config.title);
    setMetaTag('property', 'og:description', config.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', config.ogType || 'website');
    setMetaTag('property', 'og:image', ogImg);
    setMetaTag('name', 'twitter:title', config.title);
    setMetaTag('name', 'twitter:description', config.description);
    setMetaTag('name', 'twitter:image', ogImg);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }

  let ldScript = document.querySelector('script[type="application/ld+json"]');
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.setAttribute('type', 'application/ld+json');
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(config.schema);
}
