export interface EditionSpec {
  id: string;
  name: string;
  status: string;
  statusTone: 'cyan' | 'blue' | 'slate';
  targetAudience: string;
  base: string;
  kernel: string;
  desktopStack: string;
  description: string;
  included: string[];
  notes: string;
}

export const EDITIONS_DATA: EditionSpec[] = [
  {
    id: 'desktop-genesis',
    name: 'Giri OS Desktop (0.1 Genesis)',
    status: 'In Active Stabilization',
    statusTone: 'cyan',
    targetAudience: 'Linux desktop users, testers, and reviewers evaluating Giri Space',
    base: 'Debian 12 Bookworm (amd64)',
    kernel: 'Linux 6.1 LTS (Upstream Debian)',
    desktopStack: 'Giri Space + Openbox + Picom (X11)',
    description:
      'Primary flagship edition balancing quiet dark visual polish with modular desktop components, unified software management, and zero telemetry.',
    included: [
      'Giri Space top panel, floating dock, keyboard launcher, and clock popover',
      'Giri Files local file browser & PAM-backed lock screen',
      'Giri Store (Debian APT + Flatpak integration)',
      'Experimental Giri Bridge Wine compatibility manager',
      'Custom GRUB2 HiDPI theme, Plymouth splash, and installer flow',
    ],
    notes: 'Currently in pre-release stabilization on feature/genesis-stabilization; public ISO tag pending.',
  },
  {
    id: 'native-workstation',
    name: 'Native Phase 2 Developer Target',
    status: 'Standalone CMake Build',
    statusTone: 'blue',
    targetAudience: 'Systems programmers & UI contributors building C17 / Qt 6 components',
    base: 'Debian 12+ / Cross-distro CMake',
    kernel: 'Linux 6.1 LTS+',
    desktopStack: 'C17 + C++20 + Qt 6 (Giri GlassKit)',
    description:
      'Forward-looking compiled platform track replacing high-overhead script helpers with C17 hardware/system libraries and hardware-aware Qt 6 glassmorphism.',
    included: [
      'libgirihw & libgirisys compiled C17 shared/static libraries',
      'GiriGlassKit Qt 6 component & design token engine (Full / Restrained / SolidFallback)',
      'CMake preset & GoogleTest continuous unit validation suite',
      'Planned Debian packaging migration into future ISO snapshots',
    ],
    notes: 'Available in native/ source tree today; not yet bundled into live ISO images.',
  },
  {
    id: 'minimal-core',
    name: 'Giri Minimal Core Edition',
    status: 'Planned Post-Genesis',
    statusTone: 'slate',
    targetAudience: 'Lightweight virtual machines, labs, and custom appliance builders',
    base: 'Debian 12 Bookworm Slim',
    kernel: 'Linux 6.1 LTS',
    desktopStack: 'Minimal X11 + Openbox Core',
    description:
      'Stripped-back architectural variant excluding compatibility runtimes and optional bundles for ultra-lean virtualization and specialized workflows.',
    included: [
      'Minimal Debian base & core Giri Space panel/launcher utilities',
      'No pre-installed compatibility layers (Bridge/Mobile omitted)',
      'Clean APT + build-essential developer readiness',
    ],
    notes: 'Planned after official Giri OS 0.1 Genesis public ISO verification completes.',
  },
];
