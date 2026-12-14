export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'what-is-giri-os',
    question: 'What is Giri OS?',
    answer:
      'Giri OS is an independently engineered, Debian-based Linux desktop operating system featuring a bespoke desktop environment (Giri Space), a refined dark glassmorphic interface direction (Giri GlassKit), and a modular application ecosystem designed without telemetry or unnecessary background overhead.',
  },
  {
    id: 'is-it-linux-based',
    question: 'Is Giri OS Linux-based, or does it have an independent kernel?',
    answer:
      'Giri OS is Linux-based. Its core distribution targets Debian 12 Bookworm running on the upstream Linux 6.1 LTS kernel. Giri OS focuses engineering effort on the user space, desktop shell, visual design system, native C/C++/Qt 6 platform libraries, installer flow, and application compatibility layers — it does not claim or build an independent kernel.',
  },
  {
    id: 'supported-architecture',
    question: 'Which hardware architecture does Giri OS support?',
    answer:
      'Giri OS targets 64-bit x86_64 (amd64) personal computers with UEFI firmware, alongside legacy BIOS fallback support via isolinux/syslinux hybrid bootloader images. Recommended testing environments expect at least a dual-core x86_64 processor, 4 GB RAM, and 25 GB of storage.',
  },
  {
    id: 'public-installation-readiness',
    question: 'Is Giri OS ready for public installation or daily-driver use?',
    answer:
      'Not yet. Giri OS 0.1 Genesis is currently in active pre-release stabilization (branch feature/genesis-stabilization). A public ISO release is withheld until live boot behavior, PolicyKit privilege flows, session stability, and installer partitioning pass end-to-end validation. Source code and live-build configurations can be inspected and tested in a VM from GitHub.',
  },
  {
    id: 'application-compatibility',
    question: 'What is the application compatibility direction?',
    answer:
      'Native Debian APT and Flatpak packages form the stable core managed by Giri Store. Beyond native Linux software, Giri Bridge provides an experimental Wine-based compatibility workflow for Windows .exe and .msi desktop executables, while Giri Mobile is an early experimental prototype exploring Waydroid-based Android application integration — currently inactive on the Debian 12 live ISO.',
  },
  {
    id: 'is-it-open-source',
    question: 'Is Giri OS completely open source?',
    answer:
      'Yes. Giri OS system configurations, desktop shell components, native C17/C++20/Qt 6 libraries, and build tooling are published publicly on GitHub under the GNU General Public License version 3 or later (GPL-3.0-or-later), preserving full auditability and user software freedom.',
  },
  {
    id: 'how-to-contribute',
    question: 'How can developers, testers, and designers contribute?',
    answer:
      'Contributors can inspect the source tree at github.com/abhinavgiri45/giri-os, build and test live-build configurations in QEMU/KVM or VirtualBox, file reproducible bug reports on GitHub Issues, or submit pull requests across Giri Space (Python/GTK/Openbox/Picom), native platform modules (C17/C++20/Qt 6), documentation, and visual assets.',
  },
];
