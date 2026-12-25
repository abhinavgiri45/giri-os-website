import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { FlagshipBentoSection } from '../components/sections/FlagshipBentoSection';
import { DesktopExperienceSection } from '../components/sections/DesktopExperienceSection';
import { ProductShowcaseSection } from '../components/sections/ProductShowcaseSection';
import { ApplicationsSection } from '../components/sections/ApplicationsSection';
import { DevelopmentSection } from '../components/sections/DevelopmentSection';
import { ArchitectureSection } from '../components/sections/ArchitectureSection';
import { AboutSection } from '../components/sections/AboutSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      <HeroSection onNavigate={onNavigate} />
      <FlagshipBentoSection onNavigate={onNavigate} />
      <DesktopExperienceSection onNavigate={onNavigate} />
      <ProductShowcaseSection onNavigate={onNavigate} />
      <ApplicationsSection onNavigate={onNavigate} />
      <DevelopmentSection onNavigate={onNavigate} />
      <ArchitectureSection onNavigate={onNavigate} />
      <AboutSection onNavigate={onNavigate} />
      <section aria-labelledby="social-follow-title" className="border-t border-giri-border bg-giri-bgSecondary py-16 sm:py-20 theme-transition">
        <div className="giri-container flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="giri-eyebrow">Follow the project</p>
            <h2 id="social-follow-title" className="mt-2 font-display text-2xl font-semibold text-giri-text">Giri OS on Instagram</h2>
            <p className="mt-2 text-sm leading-relaxed text-giri-secondary">The official profile can share development updates, desktop and application showcases, release news and project notes as they become available.</p>
          </div>
          <a href="https://www.instagram.com/giri.os.official/" target="_blank" rel="noopener noreferrer" className="giri-btn-secondary shrink-0">@giri.os.official <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </div>
  );
};
