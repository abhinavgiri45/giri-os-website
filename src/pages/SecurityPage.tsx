import React from 'react';
import { AlertTriangle, ExternalLink, ShieldCheck } from 'lucide-react';

export const SecurityPage: React.FC = () => <article className="pt-28 pb-20">
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
    <p className="text-xs font-semibold tracking-widest uppercase text-giri-blue dark:text-cyan-400">Security and privacy</p>
    <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-giri-text">What has been verified</h1>
    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-giri-muted">Giri OS uses standard Linux account, PAM, sudo and system services. The project is still under development. This page separates implemented mechanisms from a completed security review.</p>
    <div className="mt-9 p-5 border border-amber-500/40 bg-amber-500/10 rounded-xl flex gap-3"><AlertTriangle className="w-5 h-5 text-amber-500 shrink-0"/><p className="text-sm leading-6 text-giri-text">The 25 December 2026 M1.5 audit reported a live-session sudoers cleanup defect and an account-switching issue requiring fail-closed behavior. Those findings block a public beta. Do not use this development image for sensitive or production workloads.</p></div>
    <h2 className="mt-12 text-2xl font-bold text-giri-text">Implemented foundations</h2>
    <ul className="mt-4 space-y-4 text-sm leading-6 text-giri-muted">
      <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-giri-blue shrink-0 mt-0.5"/><span><strong className="text-giri-text">Accounts and authentication:</strong> system account creation is integrated with Linux user tools and PAM. The project contains tests for account provisioning and lock-screen credential checks; those tests do not replace installed-system security validation.</span></li>
      <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-giri-blue shrink-0 mt-0.5"/><span><strong className="text-giri-text">Privilege and updates:</strong> Debian package infrastructure and standard sudo/polkit mechanisms are present. A signed Giri OS update channel or independently verified update service is not established by the current release evidence.</span></li>
      <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-giri-blue shrink-0 mt-0.5"/><span><strong className="text-giri-text">Privacy:</strong> project reports describe a no-telemetry intention. This site does not claim an independently audited zero-telemetry guarantee.</span></li>
      <li className="flex gap-3"><ShieldCheck className="w-5 h-5 text-giri-blue shrink-0 mt-0.5"/><span><strong className="text-giri-text">Recovery and encryption:</strong> no verified recovery snapshot workflow or completed encrypted-install path is documented by the M1.5 run.</span></li>
    </ul>
    <a href="https://github.com/abhinavgiri45/giri-os/blob/main/SECURITY.md" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-8 text-sm text-giri-blue hover:underline">Read source security policy <ExternalLink size={15}/></a>
  </div>
</article>;
