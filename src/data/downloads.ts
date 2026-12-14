export interface SystemRequirement {
  label: string;
  minimum: string;
  recommended: string;
}

export const SYSTEM_REQUIREMENTS: SystemRequirement[] = [
  { label: 'Processor', minimum: 'Dual-Core x86_64 (64-bit)', recommended: 'Quad-Core x86_64 or newer' },
  { label: 'Memory (RAM)', minimum: '2 GB RAM (Basic Live Boot)', recommended: '4 GB+ RAM' },
  { label: 'Storage', minimum: '16 GB free disk space', recommended: '25 GB+ SSD / NVMe' },
  { label: 'Firmware', minimum: 'Legacy BIOS (Hybrid Syslinux)', recommended: '64-bit UEFI Firmware' },
  { label: 'Graphics', minimum: 'Standard VESA / VGA framebuffer', recommended: 'OpenGL 3.3+ (Intel, AMD, NVIDIA, or VirtualBox VBoxSVGA)' },
];

export const RELEASE_STATUS = {
  version: 'Giri OS 0.1 Genesis',
  channel: 'Pre-Release Stabilization',
  branch: 'feature/genesis-stabilization',
  isoPubliclyAvailable: false,
  baseSystem: 'Debian 12 Bookworm',
  kernel: 'Linux 6.1 LTS (Upstream)',
  architecture: 'x86_64 (amd64)',
  license: 'GPL-3.0-or-later',
  repoUrl: 'https://github.com/abhinavgiri45/giri-os',
  releasesUrl: 'https://github.com/abhinavgiri45/giri-os/releases',
  blockers: [
    'Finalizing live-build hybrid UEFI El Torito + legacy syslinux bootloader consistency across virtualization and hardware targets.',
    'Aligning PolicyKit privilege elevation rules across Giri Store, Giri Updater, and local system settings.',
    'Validating end-to-end Giri Installer / Calamares disk partitioning without manual post-install recovery steps.',
    'Completing live session crash-recovery verification prior to tagging a public checksummed ISO artifact.',
  ],
};
