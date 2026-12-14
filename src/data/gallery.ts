export interface GalleryItem {
  id: string;
  title: string;
  category: 'Desktop Shell' | 'Applications & Installer' | 'Wallpapers' | 'Boot & Bootloader';
  status: string;
  resolution: string;
  imageSrc: string;
  downloadHref?: string;
  description: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'giri-space-horizon',
    title: 'Giri Space — Minimal Horizon Desktop',
    category: 'Desktop Shell',
    status: 'Verified OS Screenshot',
    resolution: '1366 × 768',
    imageSrc: '/screenshots/os/giri-space-desktop.webp',
    description:
      'Giri Space live desktop featuring the top status panel, centered digital clock over Giri Horizon, and floating glass dock.',
  },
  {
    id: 'giri-space-overview',
    title: 'Giri Space — Complete Shell & Status Bar',
    category: 'Desktop Shell',
    status: 'Verified OS Screenshot',
    resolution: '1366 × 768',
    imageSrc: '/screenshots/os/giri-space-overview.webp',
    description:
      'Full desktop shell view showing system tray readouts, network status, active dock indicators, and clean workspace spacing.',
  },
  {
    id: 'giri-launcher',
    title: 'Giri Launcher — Application Drawer',
    category: 'Desktop Shell',
    status: 'Verified OS Screenshot',
    resolution: '1366 × 768',
    imageSrc: '/screenshots/os/giri-launcher.webp',
    description:
      'Keyboard-first application launcher with category filters, workspace selector, and quick session lock/power controls.',
  },
  {
    id: 'giri-quick-settings',
    title: 'Quick Settings Control Flyout',
    category: 'Desktop Shell',
    status: 'Verified OS Screenshot',
    resolution: '1366 × 768',
    imageSrc: '/screenshots/os/giri-quick-settings.webp',
    description:
      'Translucent top-bar quick settings flyout providing instant connectivity, PipeWire audio, Night Light, and profile toggles.',
  },
  {
    id: 'giri-desktop-windows',
    title: 'Giri Terminal & Giri Files Windows',
    category: 'Desktop Shell',
    status: 'Verified OS Screenshot',
    resolution: '1024 × 640',
    imageSrc: '/screenshots/os/giri-desktop-windows.webp',
    description:
      'Openbox window session displaying system inspection output (`giri-info`, Debian Bookworm x86_64) alongside Giri Files.',
  },
  {
    id: 'giri-calendar',
    title: 'Clock & Calendar Popover',
    category: 'Desktop Shell',
    status: 'Verified OS Screenshot',
    resolution: '1366 × 768',
    imageSrc: '/screenshots/os/giri-calendar.webp',
    description:
      'Minimal top panel calendar popover matching the dark midnight surface palette.',
  },
  {
    id: 'giri-lock-screen',
    title: 'Giri PAM Lock Screen',
    category: 'Desktop Shell',
    status: 'Verified OS Screenshot',
    resolution: '1280 × 800',
    imageSrc: '/screenshots/os/giri-lock-screen.webp',
    description:
      'PAM-authenticated screen lock centering the official aerodynamic gradient G emblem above credential authentication.',
  },
  {
    id: 'giri-store-ui',
    title: 'Giri Store Application Catalog',
    category: 'Applications & Installer',
    status: 'In Development',
    resolution: '1100 × 740',
    imageSrc: '/screenshots/os/giri-store.webp',
    description:
      'Unified graphical front-end for Debian APT repositories and Flatpak applications.',
  },
  {
    id: 'giri-bridge-ui',
    title: 'Giri Bridge Prefix Manager',
    category: 'Applications & Installer',
    status: 'Experimental',
    resolution: '1060 × 700',
    imageSrc: '/screenshots/os/giri-bridge.webp',
    description:
      'Experimental Wine prefix configuration manager for desktop compatibility workflows.',
  },
  {
    id: 'giri-mobile-ui',
    title: 'Giri Mobile Input & Container Concept',
    category: 'Applications & Installer',
    status: 'Experimental Prototype',
    resolution: '1100 × 740',
    imageSrc: '/screenshots/os/giri-mobile.webp',
    description:
      'Prototype manager UI for exploring Waydroid container orchestration and desktop input mapping.',
  },
  {
    id: 'giri-installer-ui',
    title: 'Giri OS Live Installer Welcome',
    category: 'Applications & Installer',
    status: 'In Stabilization',
    resolution: '1280 × 800',
    imageSrc: '/screenshots/os/giri-installer.webp',
    description:
      'Guided first-boot installer welcome flow built cleanly for midnight editorial legibility.',
  },
  {
    id: 'wallpaper-default-dark',
    title: 'Giri Default Dark',
    category: 'Wallpapers',
    status: 'Official Wallpaper',
    resolution: '1280 × 720',
    imageSrc: '/wallpapers/giri-os-default-dark.png',
    downloadHref: '/wallpapers/giri-os-default-dark.png',
    description:
      'Default dark signature desktop backdrop tuned for Giri GlassKit translucent layers.',
  },
  {
    id: 'wallpaper-horizon',
    title: 'Giri Horizon',
    category: 'Wallpapers',
    status: 'Official Wallpaper',
    resolution: '1280 × 720',
    imageSrc: '/wallpapers/giri-horizon.png',
    downloadHref: '/wallpapers/giri-horizon.png',
    description:
      'Atmospheric electric-blue and cyan orbital limb glow over deep midnight space.',
  },
  {
    id: 'wallpaper-quantum',
    title: 'Giri Quantum',
    category: 'Wallpapers',
    status: 'Official Wallpaper',
    resolution: '1280 × 720',
    imageSrc: '/wallpapers/giri-quantum.png',
    downloadHref: '/wallpapers/giri-quantum.png',
    description:
      'Architectural midnight-navy geometric composition crafted for multi-monitor setups.',
  },
  {
    id: 'wallpaper-default-light',
    title: 'Giri Default Light',
    category: 'Wallpapers',
    status: 'Official Wallpaper',
    resolution: '1280 × 720',
    imageSrc: '/wallpapers/giri-os-default-light.png',
    downloadHref: '/wallpapers/giri-os-default-light.png',
    description:
      'Clean frosted silver-blue companion backdrop from the official Giri branding pack.',
  },
  {
    id: 'boot-plymouth',
    title: 'Plymouth Boot Emblem',
    category: 'Boot & Bootloader',
    status: 'Boot Artwork',
    resolution: 'Vector Rasterized',
    imageSrc: '/images/plymouth/logo.png',
    description:
      'Boot splash emblem asset configured inside boot/plymouth/ for initramfs-to-session transition.',
  },
  {
    id: 'boot-grub',
    title: 'GRUB2 Background Backdrop',
    category: 'Boot & Bootloader',
    status: 'Boot Artwork',
    resolution: 'HiDPI',
    imageSrc: '/images/grub/background.png',
    description:
      'High-contrast GRUB2 bootloader backdrop asset configured in boot/grub/themes/giri.',
  },
];
