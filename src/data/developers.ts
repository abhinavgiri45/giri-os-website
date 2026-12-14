export interface DevGuideSection {
  id: string;
  title: string;
  description: string;
  code: string;
  language: string;
}

export const DEV_REPO_STRUCTURE = [
  { path: 'build/live-build/', role: 'Debian 12 Bookworm ISO live-build configuration, hooks, and package lists' },
  { path: 'desktop/giri-space/', role: 'Python 3 / GTK desktop shell, dock, launcher, clock, files, and lock screen' },
  { path: 'system/', role: 'Giri Store, updater scripts, PolicyKit rules, and /etc/os-release overlays' },
  { path: 'compatibility/', role: 'Giri Bridge (Wine prefixes) and experimental Giri Mobile prototypes' },
  { path: 'installer/', role: 'Custom Giri Installer, first-boot OOBE, and Calamares configuration' },
  { path: 'boot/', role: 'GRUB2 HiDPI theme and Plymouth boot splash assets' },
  { path: 'native/', role: 'Standalone Phase 2 CMake tree: C17 libgirihw/libgirisys and C++20/Qt 6 GlassKit' },
  { path: 'packaging/debian/', role: 'Reserved target directory for upcoming .deb packaging of native/ modules' },
];

export const DEV_GUIDES: DevGuideSection[] = [
  {
    id: 'clone-repo',
    title: '1. Clone the Official Repository',
    description: 'Inspect the active stabilization branch directly from GitHub.',
    language: 'bash',
    code: `git clone https://github.com/abhinavgiri45/giri-os.git
cd giri-os
git checkout feature/genesis-stabilization`,
  },
  {
    id: 'build-native',
    title: '2. Build & Test Phase 2 Native Stack (C17 / C++20 / Qt 6)',
    description: 'Compile libgirihw, libgirisys, GiriGlassKit, and GoogleTest unit suites on Debian 12 / Linux.',
    language: 'bash',
    code: `# Prerequisites on Debian 12 Bookworm:
# sudo apt install build-essential cmake qt6-base-dev qt6-svg-dev libgtest-dev pkg-config

cmake -S . -B build-native -DGIRI_BUILD_TESTS=ON
cmake --build build-native --parallel
ctest --test-dir build-native --output-on-failure`,
  },
  {
    id: 'build-iso',
    title: '3. Local Live-Build ISO Workflow (Debian Host)',
    description: 'Generate an internal testing image using Debian live-build and validate inside QEMU/KVM.',
    language: 'bash',
    code: `# Run on a Debian 12 (x86_64) build environment with live-build installed
cd build/live-build
sudo lb clean
lb config
sudo lb build

# Test resulting image in QEMU with KVM enabled
qemu-system-x86_64 -m 4096 -smp 2 -enable-kvm -vga virtio -cdrom live-image-amd64.hybrid.iso`,
  },
];
