export interface FaqItem { id: string; question: string; answer: string; }

export const HOME_FAQS: FaqItem[] = [
  { id: 'what-is-giri-os', question: 'What is Giri OS?', answer: 'Giri OS is an independent Linux operating-system project built on Debian. Its current Giri Space desktop session has been observed in VirtualBox live sessions.' },
  { id: 'is-it-linux-based', question: 'Is Giri OS Linux-based?', answer: 'Yes. The tested M1.5 image is based on Debian 12 Bookworm and reports Linux 6.1.0-59-amd64. Giri OS does not have a custom kernel.' },
  { id: 'supported-architecture', question: 'Which hardware architecture does Giri OS support?', answer: 'The current image targets amd64/x86_64. BIOS and UEFI live boots were observed in VirtualBox. Physical-hardware compatibility and minimum requirements have not been established.' },
  { id: 'public-installation-readiness', question: 'Is Giri OS ready for public installation or everyday use?', answer: 'No. There is no public ISO download. The Calamares installer opened in the VM, but installation did not complete, and security findings remain open.' },
  { id: 'application-compatibility', question: 'Which applications are included?', answer: 'Giri Files opened in the live VM, with layout defects recorded. Giri Terminal, Control Center, Giri Store, Giri Bridge and Giri Mobile have different implementation statuses; current evidence does not verify all of them end to end.' },
  { id: 'is-it-open-source', question: 'Where is the source code?', answer: 'The operating-system source is available on GitHub at github.com/abhinavgiri45/giri-os. Review its current README and repository state for build instructions.' },
  { id: 'how-to-contribute', question: 'How can I contribute or follow development?', answer: 'Use the OS repository issues and contribution guidance to report reproducible bugs or propose changes. Follow the official @giri.os.official Instagram profile for project updates.' },
];
