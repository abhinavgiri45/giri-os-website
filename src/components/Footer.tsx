import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FOOTER_COLUMNS } from '../data/navigation';
import { RevealSection } from './motion/MotionPrimitives';
import { InstagramIcon } from './InstagramIcon';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleInternalClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('http')) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-giri-border bg-giri-bgSecondary theme-transition">
      <div className="giri-container py-16 sm:py-20">
        <RevealSection yOffset={20}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-5">
              <a
                href="/"
                onClick={(e) => handleInternalClick(e, '/')}
                className="group inline-flex items-center gap-3 rounded-lg"
              >
                <img
                  src="/logo/giri-os-icon.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <div>
                  <span className="font-display text-xl font-bold tracking-tight text-giri-text">
                    Giri <span className="text-giri-accentText">OS</span>
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-giri-muted">
                    A new way to experience computing
                  </p>
                </div>
              </a>

              <p className="max-w-md text-sm leading-relaxed text-giri-secondary">
                An independent operating-system project built on Debian, with Giri Space as its desktop environment. Genesis 0.1 is in development; installation and physical-hardware validation remain open.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://github.com/abhinavgiri45/giri-os"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group giri-btn-secondary !min-h-[40px] !px-3.5 !py-2 !text-xs"
                >
                  <span>GitHub — Giri OS</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-giri-accentText transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a href="https://www.instagram.com/giri.os.official/" target="_blank" rel="noopener noreferrer" aria-label="Instagram @giri.os.official (opens in a new tab)" className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-giri-border px-3.5 py-2 text-xs font-medium text-giri-secondary transition-colors hover:text-giri-text">
                  <InstagramIcon className="h-4 w-4" /> @giri.os.official
                </a>
                <a
                  href="/docs"
                  onClick={(e) => handleInternalClick(e, '/docs')}
                  className="giri-btn-secondary !min-h-[40px] !px-3.5 !py-2 !text-xs"
                >
                  <span>Documentation</span>
                </a>
              </div>
            </div>

            {/* 3 Clean Directory Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title}>
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-giri-text">
                    {column.title}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        {link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1 text-sm text-giri-muted transition-colors hover:text-giri-accentText"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight
                              className="h-3 w-3 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <a
                            href={link.href}
                            onClick={(e) => handleInternalClick(e, link.href)}
                            className="inline-block text-sm text-giri-muted transition-all duration-200 hover:translate-x-0.5 hover:text-giri-accentText"
                          >
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Copyright & Stack Statement */}
          <div className="mt-14 flex flex-col gap-3 border-t border-giri-border pt-8 text-xs text-giri-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Giri OS Project. System code licensed under{' '}
              <span className="font-medium text-giri-text">GPL-3.0-or-later</span>.
            </p>
            <p className="font-mono text-[11px] text-giri-muted">
              Built on Debian 12 Bookworm · Upstream Linux 6.1 LTS · x86_64
            </p>
          </div>
        </RevealSection>
      </div>
    </footer>
  );
};
