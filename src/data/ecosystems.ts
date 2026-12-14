export interface EcosystemProduct {
  id: 'giri-store' | 'giri-bridge' | 'giri-mobile';
  name: string;
  tagline: string;
  status: string;
  statusTone: 'cyan' | 'amber' | 'blue';
  description: string;
  screenshot: string;
  screenshotAlt: string;
  route: string;
  runtimeStack: string;
  capabilities: string[];
  boundaries: string[];
}

export const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    id: 'giri-store',
    name: 'Giri Store',
    tagline: 'Unified Linux software catalog for APT and Flatpak',
    status: 'In Development',
    statusTone: 'cyan',
    description:
      'Browse and install Debian 12 APT packages and sandboxed Flatpak applications through a quiet, distraction-free graphical catalog aligned with Giri Space dark surfaces.',
    screenshot: '/screenshots/os/giri-store.webp',
    screenshotAlt: 'Giri Store application catalog screenshot showing categorized Linux software on a dark interface',
    route: '/products/giri-store',
    runtimeStack: 'Python 3 · GTK · APT · Flatpak · PolicyKit',
    capabilities: [
      'Curated categories across Development, Productivity, Graphics, and Utilities',
      'Transparent source visibility between native Debian APT and Flathub Flatpaks',
      'Zero promotional banners, sponsored placements, or telemetry tracking',
    ],
    boundaries: [
      'PolicyKit privilege escalation and live APT cache refresh reliability are still undergoing Genesis 0.1 stabilization.',
    ],
  },
  {
    id: 'giri-bridge',
    name: 'Giri Bridge',
    tagline: 'Managed Wine prefixes for Windows desktop software',
    status: 'Experimental',
    statusTone: 'amber',
    description:
      'Simplifies running compatible Windows .exe and .msi desktop utilities inside isolated per-application Wine prefixes with automatic Giri Launcher shortcut creation.',
    screenshot: '/screenshots/os/giri-bridge.webp',
    screenshotAlt: 'Giri Bridge compatibility manager screenshot displaying isolated Windows prefix controls',
    route: '/products/giri-bridge',
    runtimeStack: 'Python 3 · Wine · DXVK · XDG Desktop Entries',
    capabilities: [
      'Per-app isolated Wine prefixes preventing cross-application conflicts',
      'Optional DXVK GPU translation configuration where Vulkan is present',
      'One-click desktop launcher registration alongside native Linux software',
    ],
    boundaries: [
      'Experimental compatibility layer — real-world behavior depends on upstream Wine support for each Windows binary.',
    ],
  },
  {
    id: 'giri-mobile',
    name: 'Giri Mobile',
    tagline: 'Android application & input-mapping architecture track',
    status: 'Experimental Prototype (Not in ISO)',
    statusTone: 'blue',
    description:
      'An early prototype investigating containerized Android application workflows and desktop keyboard/mouse-to-touch input profiles for future Wayland milestones.',
    screenshot: '/screenshots/os/giri-mobile.webp',
    screenshotAlt: 'Giri Mobile manager UI concept screenshot showing Android app integration and input mapping layout',
    route: '/products/giri-mobile',
    runtimeStack: 'Python 3 · Waydroid Architecture · JSON Input Maps',
    capabilities: [
      'Graphical manager concept for mobile app container controls and profiles',
      'Declarative keyboard and pointer mapping presets for desktop ergonomics',
      'Clean architectural boundary kept isolated from the stable Debian 12 ISO target',
    ],
    boundaries: [
      'Currently inactive on Debian 12 live ISO builds; full Waydroid operation depends on future Wayland compositing and kernel binder/ashmem enablement.',
    ],
  },
];
