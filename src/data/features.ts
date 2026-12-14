export type ComponentMaturity =
  | 'Implemented Prototype'
  | 'In Stabilization'
  | 'Phase 2 Native (Not in ISO)'
  | 'Experimental'
  | 'Planned';

export interface FeatureItem {
  id: string;
  name: string;
  category: 'Desktop Shell' | 'Native Platform' | 'Applications' | 'System & Boot';
  maturity: ComponentMaturity;
  badgeText: string;
  summary: string;
  details: string;
  specs: string[];
  stack: string;
  repoPath: string;
}

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: 'giri-space',
    name: 'Giri Space Desktop',
    category: 'Desktop Shell',
    maturity: 'In Stabilization',
    badgeText: 'In Stabilization',
    summary:
      'Custom Python/GTK desktop shell layered over Openbox and Picom, delivering a top status bar, floating glass dock, quick settings flyout, and workspace calm.',
    details:
      'Implemented in desktop/giri-space/, pairing Openbox window management and Picom compositing with custom Python panels, system trays, and session supervision.',
    specs: [
      'Top status panel with workspace switcher, clock/calendar flyout, and system tray',
      'Floating glass dock with live window indicators and quick pinning',
      'Quick Settings flyout for audio, network, night light, and power profiles',
      'X11 session crash recovery supervisor during live stabilization',
    ],
    stack: 'Python 3 · GTK · Openbox · Picom · X11',
    repoPath: 'desktop/giri-space/',
  },
  {
    id: 'giri-glasskit',
    name: 'Giri GlassKit',
    category: 'Native Platform',
    maturity: 'Phase 2 Native (Not in ISO)',
    badgeText: 'Phase 2 Native',
    summary:
      'Native C++20 and Qt 6 glassmorphism design system enforcing hardware-aware blur tiers and WCAG-verified surface contrast.',
    details:
      'Built in native/cpp/giri-glass/ with CMake and Qt 6. Exposes adaptive tiers (Full, Restrained, SolidFallback) via GlassTokens. Note: Phase 2 native components are standalone and not yet packaged into the live ISO.',
    specs: [
      'Midnight Navy (#060913) and Slate tokens harmonized across desktop surfaces',
      'Hardware capability scaling: Full glass, Restrained, and SolidFallback modes',
      '20px, 12px, 16px, and 8px standardized architectural radius geometry',
      'Automated GoogleTest unit coverage in native/tests/',
    ],
    stack: 'C++20 · Qt 6 (Core, Gui, Widgets, Svg, XCB) · CMake',
    repoPath: 'native/cpp/giri-glass/',
  },
  {
    id: 'native-platform',
    name: 'Native Platform Libraries',
    category: 'Native Platform',
    maturity: 'Phase 2 Native (Not in ISO)',
    badgeText: 'Phase 2 Native',
    summary:
      'Compiled C17 system libraries (libgirihw and libgirisys) designed to replace shell scripts for hardware probing, D-Bus messaging, audio, and X11 helpers.',
    details:
      'Developed under native/c/girihw and native/c/girisys as the foundation for future high-efficiency system components. Standalone CMake build today; Debian .deb packaging is planned post-Genesis 0.1.',
    specs: [
      'libgirihw: sysfs, procfs, udev, CPU/memory/GPU/battery capability detection',
      'libgirisys: D-Bus, audio state, X11 display inspection, and process helpers',
      'Clean C17 public headers designed for strict compiler warnings',
      'Tested via CTest / GoogleTest prior to OS integration',
    ],
    stack: 'C17 · CMake · udev · D-Bus · X11',
    repoPath: 'native/c/',
  },
  {
    id: 'giri-files',
    name: 'Giri Files',
    category: 'Desktop Shell',
    maturity: 'Implemented Prototype',
    badgeText: 'Prototype · Stabilizing',
    summary:
      'Focused desktop file manager featuring sidebar locations, path breadcrumbs, dual icon/list views, and FreeDesktop Trash compliance.',
    details:
      'Prototyped in desktop/giri-space/files/giri_files.py to deliver fast, distraction-free local storage navigation aligned with Giri OS visual tokens.',
    specs: [
      'Quick access sidebar for Home, Desktop, Documents, Downloads, and Trash',
      'Dual icon and detail list layouts with file previews',
      'XDG FreeDesktop Trash compliance and safe restore operations',
      'Keyboard navigation and terminal-open context integration',
    ],
    stack: 'Python 3 · GTK · GIO / GVfs',
    repoPath: 'desktop/giri-space/files/',
  },
  {
    id: 'giri-launcher-lock',
    name: 'Giri Launcher & Lock Screen',
    category: 'Desktop Shell',
    maturity: 'In Stabilization',
    badgeText: 'In Stabilization',
    summary:
      'Keyboard-first application launcher with category filtering, paired with a PAM-authenticated screen lock displaying the official aerodynamic emblem.',
    details:
      'Implemented in desktop/giri-space/launcher/ and shell/giri_lock.py. Hardening PAM authentication, display locking, and XDG desktop entry parsing.',
    specs: [
      'Instant application search across FreeDesktop .desktop categories',
      'Workspace summary and quick session power/lock triggers',
      'PAM-backed authentication lock screen (giri_lock.py)',
      'HiDPI-aware centered clock and aerodynamic emblem framing',
    ],
    stack: 'Python 3 · GTK · PAM · XDG',
    repoPath: 'desktop/giri-space/shell/',
  },
  {
    id: 'giri-store',
    name: 'Giri Store',
    category: 'Applications',
    maturity: 'In Stabilization',
    badgeText: 'In Development',
    summary:
      'Unified native software catalog combining Debian APT system packages and sandboxed Flatpak / Flathub applications behind one interface.',
    details:
      'Built in system/giri-store/. Provides curated category discovery and single-click install workflows; PolicyKit privilege alignment and package backend polish are ongoing.',
    specs: [
      'Unified search across Debian 12 Bookworm APT and Flatpak remotes',
      'Clear distinction between distro packages and sandboxed Flatpak runtimes',
      'Minimal metadata cards without advertisements or telemetry',
      'PolicyKit helper integration currently under active stabilization',
    ],
    stack: 'Python 3 · GTK · APT · Flatpak · PolicyKit',
    repoPath: 'system/giri-store/',
  },
  {
    id: 'giri-bridge',
    name: 'Giri Bridge',
    category: 'Applications',
    maturity: 'Experimental',
    badgeText: 'Experimental',
    summary:
      'Wine-based compatibility layer helping users manage isolated Windows .exe and .msi application prefixes with automatic desktop menu registration.',
    details:
      'Located in compatibility/giri-bridge/. Automates prefix creation and dependency setup on Wine 8+/DXVK, subject to upstream Windows API compatibility constraints.',
    specs: [
      'Isolated per-application Wine prefix manager',
      'DXVK / DirectX translation toggles where Vulkan hardware supports it',
      'Automatic .desktop shortcut creation inside Giri Launcher',
      'Experimental support: suitability depends on application Wine compatibility',
    ],
    stack: 'Python 3 · Wine · DXVK · Winetricks',
    repoPath: 'compatibility/giri-bridge/',
  },
  {
    id: 'giri-mobile',
    name: 'Giri Mobile',
    category: 'Applications',
    maturity: 'Experimental',
    maturityNote: undefined,
    badgeText: 'Experimental · Prototype',
    summary:
      'Early Waydroid-oriented Android app integration concept and keyboard/mouse input mapper — currently experimental and inactive on Debian 12 live ISO builds.',
    details:
      'Prototyped in compatibility/giri-mobile/. Because Debian 12 Bookworm default kernels require binder/ashmem kernel configuration and Wayland compositing for Waydroid, Giri Mobile remains an experimental architecture track.',
    specs: [
      'JSON keyboard-to-touch input mapping concept and manager GUI',
      'Explores LXC container lifecycle hooks for Android images',
      'Requires Wayland session + binder/ashmem kernel modules (not in Genesis ISO)',
      'Kept separated so Debian 12 live stabilization remains reliable',
    ],
    stack: 'Python 3 · Waydroid Concept · Input Mapping JSON',
    repoPath: 'compatibility/giri-mobile/',
  } as FeatureItem,
  {
    id: 'boot-installer-pipeline',
    name: 'Boot, Live-Build & Installer Pipeline',
    category: 'System & Boot',
    maturity: 'In Stabilization',
    badgeText: 'In Stabilization',
    summary:
      'Debian 12 live-build image pipeline with custom GRUB2 HiDPI theme, Plymouth splash transition, Calamares partitioning, and Giri OOBE.',
    details:
      'Rooted in build/live-build/, boot/, and installer/. Actively resolving hybrid UEFI/BIOS live-boot parity and automated SquashFS verification before public ISO release.',
    specs: [
      'Debian 12 Bookworm base with upstream Linux 6.1 LTS kernel (x86_64)',
      'Custom GRUB2 HiDPI menu theme and Plymouth splash handoff',
      'Custom Giri Installer & OOBE paired with Calamares partitioning foundation',
      'Hybrid UEFI + legacy BIOS syslinux bootloader pipeline',
    ],
    stack: 'Debian live-build · GRUB2 · Plymouth · Calamares · SquashFS',
    repoPath: 'build/live-build/',
  },
];
