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
    id: 'giri-space-live-uefi',
    title: 'Giri Space live desktop · UEFI',
    category: 'Desktop Shell',
    status: 'VirtualBox live session · 25 Dec 2026',
    resolution: '1280 × 800',
    imageSrc: '/images/evidence/giri-space-live-uefi.png',
    description: 'Genuine desktop capture from a VirtualBox UEFI live session. This is not an installed system.',
  },
  {
    id: 'giri-files-live-bios',
    title: 'Giri Files · BIOS live session',
    category: 'Applications & Installer',
    status: 'Opened in VirtualBox live session',
    resolution: '1280 × 800',
    imageSrc: '/images/evidence/giri-files-live-bios.png',
    description: 'Giri Files opened in the BIOS VM. The evidence report notes mount-list clutter and a window sizing defect.',
  },
  {
    id: 'calamares-live-bios',
    title: 'Calamares installer welcome screen',
    category: 'Applications & Installer',
    status: 'Install not completed',
    resolution: '1280 × 800',
    imageSrc: '/images/evidence/calamares-live-bios-welcome.png',
    description: 'Welcome screen from a BIOS live session. The VM did not meet the RAM threshold, so installation was not verified.',
  },
  {
    id: 'giri-glasskit-ci',
    title: 'GiriGlassKit · CI visual test',
    category: 'Desktop Shell',
    status: 'Debian 12 Xvfb/GLX component test',
    resolution: '1920 × 1080',
    imageSrc: '/images/evidence/giri-glasskit-xvfb-validation.png',
    description: 'Controlled native component test. This is not a screenshot of a booted Giri OS image.',
  },
  {
    id: 'wallpaper-default-dark',
    title: 'Giri Default Dark',
    category: 'Wallpapers',
    status: 'Official Wallpaper',
    resolution: '1280 × 720',
    imageSrc: '/wallpapers/giri-os-default-dark.png',
    downloadHref: '/wallpapers/giri-os-default-dark.png',
    description: 'Official Giri OS desktop wallpaper artwork.',
  },
  {
    id: 'wallpaper-horizon',
    title: 'Giri Horizon',
    category: 'Wallpapers',
    status: 'Official Wallpaper',
    resolution: '1280 × 720',
    imageSrc: '/wallpapers/giri-horizon.png',
    downloadHref: '/wallpapers/giri-horizon.png',
    description: 'Official Giri OS desktop wallpaper artwork.',
  },
  {
    id: 'wallpaper-quantum',
    title: 'Giri Quantum',
    category: 'Wallpapers',
    status: 'Official Wallpaper',
    resolution: '1280 × 720',
    imageSrc: '/wallpapers/giri-quantum.png',
    downloadHref: '/wallpapers/giri-quantum.png',
    description: 'Official Giri OS desktop wallpaper artwork.',
  },
  {
    id: 'wallpaper-default-light',
    title: 'Giri Default Light',
    category: 'Wallpapers',
    status: 'Official Wallpaper',
    resolution: '1280 × 720',
    imageSrc: '/wallpapers/giri-os-default-light.png',
    downloadHref: '/wallpapers/giri-os-default-light.png',
    description: 'Official Giri OS desktop wallpaper artwork.',
  },
  {
    id: 'boot-plymouth',
    title: 'Plymouth Boot Emblem',
    category: 'Boot & Bootloader',
    status: 'Boot Artwork',
    resolution: 'Vector Rasterized',
    imageSrc: '/images/plymouth/logo.png',
    description: 'Branding artwork configured for the project boot splash; not a boot-session screenshot.',
  },
  {
    id: 'boot-grub',
    title: 'GRUB2 Background Backdrop',
    category: 'Boot & Bootloader',
    status: 'Boot Artwork',
    resolution: 'HiDPI',
    imageSrc: '/images/grub/background.png',
    description: 'Branding artwork configured for the project bootloader; not a boot-session screenshot.',
  },
];
