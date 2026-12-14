export interface SubsystemStatus {
  name: string;
  scope: 'ISO Target (Genesis 0.1)' | 'Standalone Phase 2' | 'Experimental Track';
  state: 'Stabilizing' | 'Compiled Standalone' | 'Experimental' | 'Inactive on ISO';
  notes: string;
}

export interface VerifiedCommit {
  hash: string;
  date: string;
  message: string;
  area: string;
}

export const SYSTEM_STATUS_MATRIX: SubsystemStatus[] = [
  {
    name: 'Debian 12 Live-Build & Linux 6.1 LTS Base',
    scope: 'ISO Target (Genesis 0.1)',
    state: 'Stabilizing',
    notes: 'Hybrid UEFI/BIOS bootloader pipeline updated; awaiting final repeatable ISO test validation.',
  },
  {
    name: 'Giri Space Shell (Openbox / Picom / Panels)',
    scope: 'ISO Target (Genesis 0.1)',
    state: 'Stabilizing',
    notes: 'Top bar, floating dock, quick settings, launcher, and session recovery active under X11 stabilization.',
  },
  {
    name: 'Giri Files & PAM Lock Screen',
    scope: 'ISO Target (Genesis 0.1)',
    state: 'Stabilizing',
    notes: 'Core workflows implemented in Python/GTK; hardening keyboard flow and PAM authentication.',
  },
  {
    name: 'Giri Installer & Calamares Partitioning',
    scope: 'ISO Target (Genesis 0.1)',
    state: 'Stabilizing',
    notes: 'Welcome flow and Calamares theme configured; storage edge-case testing active before public release.',
  },
  {
    name: 'Giri Store (APT + Flatpak Catalog)',
    scope: 'ISO Target (Genesis 0.1)',
    state: 'Stabilizing',
    notes: 'UI browsing active; aligning PolicyKit helpers and package install error recovery.',
  },
  {
    name: 'Native Libraries (libgirihw / libgirisys) & Giri GlassKit',
    scope: 'Standalone Phase 2',
    state: 'Compiled Standalone',
    notes: 'Builds via root CMakeLists.txt with C17/C++20/Qt 6 & GTest; packaging/debian/ integration follows Genesis 0.1.',
  },
  {
    name: 'Giri Bridge (Wine Prefix Manager)',
    scope: 'Experimental Track',
    state: 'Experimental',
    notes: 'Functional prefix launcher prototype; compatibility depends on Wine runtime support per Windows binary.',
  },
  {
    name: 'Giri Mobile (Waydroid Android Track)',
    scope: 'Experimental Track',
    state: 'Inactive on ISO',
    notes: 'UI and input-map prototype exists in compatibility/giri-mobile/; disabled on Debian 12 X11 ISO builds.',
  },
];

// Ground-truth commits recorded from abhinavgiri45/giri-os
export const VERIFIED_COMMITS: VerifiedCommit[] = [
  {
    hash: '1f9675c',
    date: '2026-12-09',
    message: 'feat(giri-os): introduce native Phase 2 system foundations',
    area: 'Native C17 / Qt 6',
  },
  {
    hash: 'a320816',
    date: '2026-11-18',
    message: 'fix(build): restore canonical --bootloader syslinux for live-build isohybrid binary creation',
    area: 'ISO Build Pipeline',
  },
  {
    hash: '517dc16',
    date: '2026-11-18',
    message: 'fix(build): use singular --bootloader flag in auto/config for live-build compatibility',
    area: 'ISO Build Pipeline',
  },
  {
    hash: '031b6ca',
    date: '2026-11-18',
    message: 'fix(stability): enable hybrid UEFI/BIOS bootloader, Plymouth DRM release override, and fail-safe session crash recovery',
    area: 'Boot & Session',
  },
  {
    hash: '3d230a1',
    date: '2026-11-17',
    message: 'fix(build): remove dangling symlinks before copying bootloader binaries',
    area: 'ISO Build Pipeline',
  },
  {
    hash: '638fd21',
    date: '2026-11-17',
    message: 'fix(ci): format python inline verification script in build workflow',
    area: 'CI & Verification',
  },
];
