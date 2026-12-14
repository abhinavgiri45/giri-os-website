import React, { Suspense, lazy, useEffect, useState, useCallback } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SectionIndexRail } from './components/SectionIndexRail';
import { HomePage } from './pages/HomePage';
import { updatePageSeo } from './utils/seo';
import { GIRI_EASE } from './components/motion/MotionPrimitives';

const FeaturesPage = lazy(() =>
  import('./pages/FeaturesPage').then((m) => ({ default: m.FeaturesPage }))
);
const ApplicationEcosystemPage = lazy(() =>
  import('./pages/ApplicationEcosystemPage').then((m) => ({ default: m.ApplicationEcosystemPage }))
);
const GiriBridgePage = lazy(() =>
  import('./pages/products/GiriBridgePage').then((m) => ({ default: m.GiriBridgePage }))
);
const GiriMobilePage = lazy(() =>
  import('./pages/products/GiriMobilePage').then((m) => ({ default: m.GiriMobilePage }))
);
const GiriStorePage = lazy(() =>
  import('./pages/products/GiriStorePage').then((m) => ({ default: m.GiriStorePage }))
);
const EditionsPage = lazy(() =>
  import('./pages/EditionsPage').then((m) => ({ default: m.EditionsPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const DownloadsPage = lazy(() =>
  import('./pages/DownloadsPage').then((m) => ({ default: m.DownloadsPage }))
);
const DocsPage = lazy(() =>
  import('./pages/DocsPage').then((m) => ({ default: m.DocsPage }))
);
const DevelopersPage = lazy(() =>
  import('./pages/DevelopersPage').then((m) => ({ default: m.DevelopersPage }))
);
const RoadmapPage = lazy(() =>
  import('./pages/RoadmapPage').then((m) => ({ default: m.RoadmapPage }))
);
const ChangelogPage = lazy(() =>
  import('./pages/ChangelogPage').then((m) => ({ default: m.ChangelogPage }))
);
const StatusPage = lazy(() =>
  import('./pages/StatusPage').then((m) => ({ default: m.StatusPage }))
);
const SecurityPage = lazy(() =>
  import('./pages/SecurityPage').then((m) => ({ default: m.SecurityPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function normalizeRoute(raw: string): string {
  const [pathPart, hashPart] = raw.split('#');
  const trimmed =
    pathPart && pathPart !== '/' && pathPart.endsWith('/')
      ? pathPart.slice(0, -1)
      : pathPart || '/';
  return hashPart ? `${trimmed}#${hashPart}` : trimmed;
}

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return normalizeRoute(window.location.pathname + window.location.hash);
    }
    return '/';
  });

  const scrollToTarget = useCallback((hash: string) => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const attemptScroll = (tries = 0) => {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      } else if (tries < 8) {
        window.setTimeout(() => attemptScroll(tries + 1), 65);
      }
    };
    window.requestAnimationFrame(() => attemptScroll(0));
  }, []);

  const navigate = useCallback(
    (targetPath: string) => {
      const normalized = normalizeRoute(targetPath);
      const [, hashPart] = normalized.split('#');

      if (typeof window !== 'undefined') {
        const currentFull = normalizeRoute(window.location.pathname + window.location.hash);
        if (currentFull !== normalized) {
          window.history.pushState({}, '', normalized);
        }
      }

      setCurrentPath(normalized);
      scrollToTarget(hashPart || '');
    },
    [scrollToTarget]
  );

  useEffect(() => {
    updatePageSeo(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizeRoute(window.location.pathname + window.location.hash);
      setCurrentPath(next);
      const [, hash] = next.split('#');
      scrollToTarget(hash || '');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToTarget]);

  const basePath = currentPath.split('#')[0] || '/';

  const renderPage = () => {
    switch (basePath) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/features':
        return <FeaturesPage onNavigate={navigate} />;
      case '/features/application-ecosystem':
        return <ApplicationEcosystemPage onNavigate={navigate} />;
      case '/products/giri-bridge':
        return <GiriBridgePage onNavigate={navigate} />;
      case '/products/giri-mobile':
        return <GiriMobilePage onNavigate={navigate} />;
      case '/products/giri-store':
        return <GiriStorePage onNavigate={navigate} />;
      case '/editions':
        return <EditionsPage onNavigate={navigate} />;
      case '/gallery':
        return <GalleryPage onNavigate={navigate} />;
      case '/downloads':
        return <DownloadsPage onNavigate={navigate} />;
      case '/docs':
        return <DocsPage onNavigate={navigate} />;
      case '/developers':
        return <DevelopersPage onNavigate={navigate} />;
      case '/roadmap':
        return <RoadmapPage onNavigate={navigate} />;
      case '/changelog':
        return <ChangelogPage onNavigate={navigate} />;
      case '/status':
        return <StatusPage onNavigate={navigate} />;
      case '/security':
        return <SecurityPage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-giri-bg text-giri-text theme-transition">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:border focus:border-giri-accent focus:bg-giri-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-giri-text shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar currentPath={currentPath} onNavigate={navigate} />

        {basePath === '/' && <SectionIndexRail onNavigate={navigate} />}

        <main id="main-content" className="flex-1 focus:outline-none">
          <Suspense
            fallback={
              <div className="giri-container py-24 text-center font-mono text-xs text-giri-muted">
                Loading route...
              </div>
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={basePath}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: GIRI_EASE }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </Suspense>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
};
export default App;
