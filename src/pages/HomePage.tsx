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
    </div>
  );
};
