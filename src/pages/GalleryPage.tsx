import React, { useState } from 'react';
import { Download, Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { GALLERY_ITEMS, GalleryItem } from '../data/gallery';
import { PageHeader } from '../components/PageHeader';
import { Modal } from '../components/Modal';
import { GIRI_SPRING, StaggerGrid, StaggerItem } from '../components/motion/MotionPrimitives';

interface GalleryPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES = [
  'All',
  'Desktop Shell',
  'Applications & Installer',
  'Wallpapers',
  'Boot & Bootloader',
] as const;

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const items =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === selectedCategory);

  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Visual Archive"
        title="Screenshots & Official Wallpapers"
        description="Genuine VM captures, a clearly identified native component test, boot artwork and official wallpapers. Captions state the capture context and validation limits."
        badgeText={`${GALLERY_ITEMS.length} Curated Assets`}
        badgeTone="cyan"
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-giri-bgSecondary theme-transition">
        <div className="giri-container">
          <div
            role="tablist"
            aria-label="Filter gallery items"
            className="flex gap-2 overflow-x-auto pb-4"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative z-10 shrink-0 min-h-[44px] rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'border-giri-accent/45 text-giri-text'
                      : 'border-giri-border bg-giri-surface text-giri-muted hover:border-giri-borderStrong hover:text-giri-text'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-cat-pill"
                      transition={GIRI_SPRING}
                      className="absolute inset-0 -z-10 rounded-lg bg-giri-surfaceSubtle shadow-sm"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          <StaggerGrid key={selectedCategory} className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <article className="giri-panel-interactive flex h-full flex-col overflow-hidden">
                  <div className="group relative aspect-[16/10] w-full overflow-hidden border-b border-giri-border bg-[#090D14]">
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-500 ease-editorial group-hover:scale-[1.03] ${
                        item.category === 'Wallpapers' ? 'object-cover' : 'object-contain p-3'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      aria-label={`Inspect ${item.title}`}
                      className="absolute right-2.5 top-2.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#090D14]/85 text-white backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:border-sky-400/60"
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-giri-muted">
                        <span className="text-giri-accentText">{item.category}</span>
                        <span>{item.resolution}</span>
                      </div>
                      <h2 className="mt-2 font-display text-lg font-semibold text-giri-text">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-giri-secondary">
                        {item.description}
                      </p>
                    </div>

                    {item.downloadHref && (
                      <div className="mt-4 border-t border-giri-border pt-3.5">
                        <a
                          href={item.downloadHref}
                          download
                          className="giri-btn-secondary w-full justify-center text-xs"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Download PNG</span>
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <Modal
        isOpen={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title}
      >
        {activeItem && (
          <div className="space-y-4">
            <img
              src={activeItem.imageSrc}
              alt={activeItem.title}
              className="w-full rounded-lg border border-giri-border bg-[#090D14]"
            />
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-giri-secondary">
              <p>{activeItem.description}</p>
              {activeItem.downloadHref && (
                <a href={activeItem.downloadHref} download className="giri-btn-primary">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Full Asset</span>
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
