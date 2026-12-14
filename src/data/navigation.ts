export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', sectionId: 'home' },
  { label: 'Features', href: '/#features', sectionId: 'features' },
  { label: 'Desktop', href: '/#desktop', sectionId: 'desktop' },
  { label: 'Applications', href: '/#applications', sectionId: 'applications' },
  { label: 'Development', href: '/#development', sectionId: 'development' },
  { label: 'About', href: '/#about', sectionId: 'about' },
];

export const HEADER_CTA: NavItem = {
  label: 'Get Giri OS',
  href: '/downloads',
};

export interface FooterColumn {
  title: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Operating System',
    links: [
      { label: 'Features & Stack', href: '/features' },
      { label: 'Desktop Showcase', href: '/#desktop' },
      { label: 'Application Ecosystem', href: '/features/application-ecosystem' },
      { label: 'Giri Store', href: '/products/giri-store' },
      { label: 'Giri Bridge', href: '/products/giri-bridge' },
      { label: 'Giri Mobile', href: '/products/giri-mobile' },
      { label: 'Editions & Specs', href: '/editions' },
    ],
  },
  {
    title: 'Engineering & Releases',
    links: [
      { label: 'Release Status', href: '/downloads' },
      { label: 'Architecture & Roadmap', href: '/roadmap' },
      { label: 'System Status Matrix', href: '/status' },
      { label: 'Changelog', href: '/changelog' },
      { label: 'Developer Portal', href: '/developers' },
      { label: 'Security & Privacy', href: '/security' },
    ],
  },
  {
    title: 'Resources & Source',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Visual Gallery', href: '/gallery' },
      { label: 'About Giri OS', href: '/about' },
      { label: 'OS Repository', href: 'https://github.com/abhinavgiri45/giri-os', external: true },
      { label: 'Website Repository', href: 'https://github.com/abhinavgiri45/giri-os-website', external: true },
      { label: 'Contribute Guide', href: 'https://github.com/abhinavgiri45/giri-os/blob/feature/genesis-stabilization/CONTRIBUTING.md', external: true },
    ],
  },
];
