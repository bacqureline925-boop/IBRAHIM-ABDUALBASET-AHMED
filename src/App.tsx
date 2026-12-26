import { useEffect, useState, useCallback, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  PROJECTS,
  AI_LAB_ITEMS,
  ProjectItem,
  RoutePath,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StatusWidget } from './components/StatusWidget';
import { ScrollStickerPopup } from './components/ScrollStickerPopup';
import { CustomCursor } from './components/CustomCursor';
import { ProjectModal } from './components/ProjectModal';
import { SignaturePreloader } from './components/SignaturePreloader';
import { SvgStrokeTransition } from './components/SvgStrokeTransition';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function parseHashRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  if (raw === '/work' || raw === '/about' || raw === '/contact') return raw;
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>('/');
  const [transitioning, setTransitioning] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const pendingRouteRef = useRef<RoutePath>('/');

  useEffect(() => {
    // Light mode only
    document.documentElement.classList.remove('dark');
    try {
      window.localStorage.removeItem('ibrahim-studio-theme');
    } catch {
      // ignore storage errors
    }

    // Always start on the main Hero section at y=0 after a fresh load / preloader
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setRoute('/');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setRoute('/');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const navigate = useCallback(
    (next: RoutePath) => {
      if (transitioning) return;
      if (next === route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      pendingRouteRef.current = next;
      setTransitioning(true);
    },
    [route, transitioning]
  );

  const handleTransitionMidpoint = useCallback(() => {
    const next = pendingRouteRef.current;
    window.location.hash = next === '/' ? '' : next;
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const handleTransitionComplete = useCallback(() => {
    setTransitioning(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-background text-foreground transition-colors duration-200 flex flex-col">
        <SignaturePreloader onComplete={handlePreloaderComplete} />
        <CustomCursor />

        <Navbar
          currentRoute={route}
          onNavigate={navigate}
        />

        {/* Cascading SVG Stroke Wipe Page Transition (youtu.be/2iFqs0MmSs4 style) */}
        <SvgStrokeTransition
          active={transitioning}
          onMidpoint={handleTransitionMidpoint}
          onComplete={handleTransitionComplete}
        />

        {/* Active Route View */}
        <div className="flex-1 w-full">
          {route === '/' && (
            <HomePage onNavigate={navigate} onOpenProject={setSelectedProject} />
          )}
          {route === '/work' && (
            <WorkPage onOpenProject={setSelectedProject} />
          )}
          {route === '/about' && <AboutPage onNavigate={navigate} />}
          {route === '/contact' && <ContactPage />}
        </div>

        <Footer onNavigate={navigate} />

        <StatusWidget />
        <ScrollStickerPopup route={route} />

        <ProjectModal
          project={selectedProject}
          allProjects={
            selectedProject?.tab === 'ai-lab' ? AI_LAB_ITEMS : PROJECTS
          }
          onClose={() => setSelectedProject(null)}
          onSelect={setSelectedProject}
          onContact={() => navigate('/contact')}
        />
      </div>
    </MotionConfig>
  );
}
