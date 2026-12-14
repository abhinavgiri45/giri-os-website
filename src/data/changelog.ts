export interface ChangelogEntry {
  version: string;
  date: string;
  tag: string;
  status: string;
  summary: string;
  highlights: string[];
  commitRef: string;
}

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: 'Native Phase 2 Foundations (v0.2.0-native)',
    date: '2026-12-09',
    tag: 'Phase 2 Standalone · CMake',
    status: 'Merged on feature/genesis-stabilization',
    summary:
      'Introduced the standalone C17 and C++20/Qt 6 native engineering tree alongside unit tests, establishing typed hardware inspection and Giri GlassKit adaptive visual tokens for post-Genesis integration.',
    highlights: [
      'Added native/c/girihw (libgirihw) in C17 for sysfs, procfs, GPU, and battery capability probing',
      'Added native/c/girisys (libgirisys) in C17 for D-Bus, audio, and X11 helpers',
      'Added native/cpp/giri-glass (Giri GlassKit) on C++20 & Qt 6 with Full, Restrained, and SolidFallback tiers',
      'Configured root CMakeLists.txt (GiriOSNative v0.2.0) and GoogleTest suite in native/tests/',
    ],
    commitRef: '1f9675c',
  },
  {
    version: 'Genesis 0.1 Stabilization Updates',
    date: '2026-11-18',
    tag: 'ISO Pipeline & Session Hardening',
    status: 'In Active Stabilization',
    summary:
      'Resolved bootloader hybrid image flags, Plymouth DRM handoff behavior, and X11 session recovery loops inside the Debian 12 live-build configuration.',
    highlights: [
      'Configured hybrid UEFI + BIOS syslinux bootloader generation in live-build auto/config',
      'Added Plymouth DRM release override to prevent display server lock contention at handoff',
      'Introduced fail-safe Openbox / Giri Space crash recovery supervision',
      'Cleaned dangling bootloader symlinks during SquashFS/ISO staging',
    ],
    commitRef: '031b6ca / a320816',
  },
  {
    version: 'Giri OS 0.1 Genesis Foundation',
    date: 'Development Baseline',
    tag: 'Genesis 0.1 Base Architecture',
    status: 'Internal Testing',
    summary:
      'Established the Debian 12 Bookworm (Linux 6.1 LTS, x86_64) distribution skeleton, official Giri OS visual branding, Giri Space Python shell, Giri Store, and compatibility prototypes.',
    highlights: [
      'Built Debian 12 Bookworm live-build tree with GRUB2 HiDPI and Plymouth visual assets',
      'Implemented initial Giri Space top bar, floating dock, launcher, quick settings, clock popover, Giri Files, and lock screen',
      'Built initial Giri Store catalog and experimental Giri Bridge / Giri Mobile prototypes',
      'Integrated Calamares and custom Giri Installer / OOBE visual templates',
    ],
    commitRef: 'feature/genesis-stabilization',
  },
];
