export type MilestoneStatus = 'Completed' | 'In Stabilization' | 'Phase 2 Native' | 'Planned';

export interface RoadmapMilestone {
  id: number;
  phase: string;
  title: string;
  status: MilestoneStatus;
  summary: string;
  items: Array<{ label: string; state: 'done' | 'active' | 'pending' }>;
  repoReference: string;
}

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 1,
    phase: 'Foundation',
    title: 'Debian 12 Live-Build Core & System Base',
    status: 'Completed',
    summary:
      'Established the Debian 12 Bookworm (amd64) live-build configuration running on the upstream Linux 6.1 LTS kernel with deterministic repository structure.',
    items: [
      { label: 'Debian 12 Bookworm base package manifests & live chroot hooks', state: 'done' },
      { label: 'Upstream Linux 6.1 LTS x86_64 kernel configuration', state: 'done' },
      { label: 'Official Giri OS branding guidelines, aerodynamic emblem, and os-release markers', state: 'done' },
    ],
    repoReference: 'build/live-build/ & system/etc/os-release',
  },
  {
    id: 2,
    phase: 'Boot & Session',
    title: 'GRUB2 HiDPI Theme, Plymouth Splash & Recovery',
    status: 'Completed',
    summary:
      'Implemented hybrid UEFI/BIOS syslinux bootloader generation, DRM-aware Plymouth splash transitions, and X11 session crash recovery supervision.',
    items: [
      { label: 'Hybrid UEFI & BIOS syslinux/grub bootloader generation', state: 'done' },
      { label: 'Plymouth DRM release override & splash visuals', state: 'done' },
      { label: 'Fail-safe Openbox/Giri Space session crash recovery loop', state: 'done' },
    ],
    repoReference: 'boot/ & desktop/giri-space/session/',
  },
  {
    id: 3,
    phase: 'Genesis 0.1 Release Blocker',
    title: 'Desktop Shell, PolicyKit & Installer Stabilization',
    status: 'In Stabilization',
    summary:
      'Hardening Giri Space panels, PAM screen locking, Giri Store privilege policies, and Calamares / Giri Installer partitioning before tagging the first public ISO.',
    items: [
      { label: 'End-to-end live ISO boot verification across UEFI and BIOS VMs', state: 'active' },
      { label: 'PolicyKit rule alignment for Giri Store and system updaters', state: 'active' },
      { label: 'Unattended installer partition validation & OOBE handoff', state: 'active' },
      { label: 'Reproducible public SHA-256 checksum publishing workflow', state: 'pending' },
    ],
    repoReference: 'feature/genesis-stabilization',
  },
  {
    id: 4,
    phase: 'Phase 2 Architecture',
    title: 'Native C17 System Libraries & C++20/Qt 6 GlassKit',
    status: 'Phase 2 Native',
    summary:
      'Standalone CMake workspace delivering compiled C17 hardware/system interfaces and Qt 6 GlassKit visual tokens alongside GoogleTest coverage. Not yet packaged into the ISO.',
    items: [
      { label: 'libgirihw (C17 sysfs, procfs, udev, GPU & battery inspection)', state: 'done' },
      { label: 'libgirisys (C17 D-Bus, PipeWire/audio, and X11 utilities)', state: 'done' },
      { label: 'Giri GlassKit (C++20 / Qt 6 Full, Restrained & SolidFallback tiers)', state: 'done' },
      { label: 'Debian .deb packaging & ISO integration after Genesis 0.1 tag', state: 'pending' },
    ],
    repoReference: 'CMakeLists.txt & native/',
  },
  {
    id: 5,
    phase: 'Applications',
    title: 'Giri Store & Cross-Format Compatibility Polish',
    status: 'Planned',
    summary:
      'Refine native Debian APT + Flatpak integration in Giri Store while maturing experimental Giri Bridge (Wine) and researching Wayland requirements for Giri Mobile.',
    items: [
      { label: 'Production-hardened Giri Store APT + Flatpak transactions', state: 'pending' },
      { label: 'Improved Giri Bridge prefix templates & DXVK diagnostics', state: 'pending' },
      { label: 'Wayland session architecture for future Giri Mobile runtime compatibility', state: 'pending' },
    ],
    repoReference: 'system/giri-store/ & compatibility/',
  },
  {
    id: 6,
    phase: 'Long-Term Evolution',
    title: 'Wayland Compositor Transition & Native Desktop Daemons',
    status: 'Planned',
    summary:
      'Progressive migration from Python + Openbox/X11 session tooling toward native compiled Qt 6 / C++20 components and modern Wayland display protocols.',
    items: [
      { label: 'Gradual replacement of Python shell applets with compiled native daemons', state: 'pending' },
      { label: 'wlroots / Wayland compositor evaluation for modern multi-monitor scaling', state: 'pending' },
      { label: 'Automated Btrfs snapshot & rollback menu integration', state: 'pending' },
    ],
    repoReference: 'Long-term Architecture Roadmap',
  },
];
