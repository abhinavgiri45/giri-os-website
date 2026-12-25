export interface EcosystemProduct {
  id: 'giri-store' | 'giri-bridge' | 'giri-mobile';
  name: string;
  tagline: string;
  status: string;
  statusTone: 'cyan' | 'amber' | 'blue';
  description: string;
  screenshot: string;
  screenshotAlt: string;
  route: string;
  runtimeStack: string;
  capabilities: string[];
  boundaries: string[];
}

export const ECOSYSTEM_PRODUCTS: EcosystemProduct[] = [
  {
    id: 'giri-store',
    name: 'Giri Store',
    tagline: 'Software catalog under development',
    status: 'In Development',
    statusTone: 'cyan',
    description:
      'The source repository contains a graphical catalog and APT/Flatpak backend modules. End-to-end package installation has not been established by the current VM validation.',
    screenshot: '',
    screenshotAlt: 'No current Giri Store application capture is presented',
    route: '/products/giri-store',
    runtimeStack: 'Python 3 · GTK · APT · Flatpak · PolicyKit',
    capabilities: [
      'APT and Flatpak integration code is present in the repository',
      'End-to-end package installs and permission prompts were not verified in the M1.5 VM',
      'The M1.5 VM evidence does not verify end-to-end installs',
    ],
    boundaries: [
      'End-to-end package installation and permission flows were not verified in the M1.5 VM.',
    ],
  },
  {
    id: 'giri-bridge',
    name: 'Giri Bridge',
    tagline: 'Experimental Windows compatibility tooling',
    status: 'Experimental',
    statusTone: 'amber',
    description:
      'The repository contains Wine prefix and application launch tooling. Compatibility and integration vary by software and have not been broadly validated.',
    screenshot: '',
    screenshotAlt: 'No current Giri Bridge application capture is presented',
    route: '/products/giri-bridge',
    runtimeStack: 'Python 3 · Wine · DXVK · XDG Desktop Entries',
    capabilities: [
      'Wine prefix management code exists in the project source',
      'Runtime behavior depends on Wine, drivers and the application',
      'End-to-end compatibility is not established by current VM evidence',
    ],
    boundaries: [
      'Experimental compatibility layer — real-world behavior depends on upstream Wine support for each Windows binary.',
    ],
  },
  {
    id: 'giri-mobile',
    name: 'Giri Mobile',
    tagline: 'Early Android integration prototype',
    status: 'Experimental Prototype (Not in ISO)',
    statusTone: 'blue',
    description:
      'The source includes Android package and input-mapping tooling. An active Android runtime or tested application catalogue is not established.',
    screenshot: '',
    screenshotAlt: 'No current Giri Mobile application capture is presented',
    route: '/products/giri-mobile',
    runtimeStack: 'Python 3 · Waydroid Architecture · JSON Input Maps',
    capabilities: [
      'APK handling and input mapping code is present in the repository',
      'The current evidence does not establish a working Android runtime',
      'This prototype is not verified in the Genesis live image',
    ],
    boundaries: [
      'End-to-end runtime validation is outstanding; no general Android app compatibility claim is made.',
    ],
  },
];
