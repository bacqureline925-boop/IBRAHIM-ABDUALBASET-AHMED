import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { RoutePath } from '../data/portfolioData';
import { RollingButton } from './RollingButton';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

const NAV_ITEMS: { label: string; route: RoutePath }[] = [
  { label: 'Home', route: '/' },
  { label: 'Work', route: '/work' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const BRAND_LETTERS = [
  { char: 'I', hx: 2, hy: -6, hr: -14 },
  { char: 'b', hx: 8, hy: 5, hr: 11 },
  { char: 'r', hx: -3, hy: -8, hr: -16 },
  { char: 'a', hx: 5, hy: 6, hr: 14 },
  { char: 'h', hx: -4, hy: -5, hr: -10 },
  { char: 'i', hx: 6, hy: 7, hr: 18 },
  { char: 'm', hx: -2, hy: -6, hr: -12 },
];

export function Navbar({
  currentRoute,
  onNavigate,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [brandExpanded, setBrandExpanded] = useState(true);
  const [brandHovered, setBrandHovered] = useState(false);

  // Exact quang.studio logo cadence: plays forward on mount -> holds 2s -> reverses -> replays on hover or every 10s
  useEffect(() => {
    if (brandHovered) {
      setBrandExpanded(true);
      return;
    }
    const delay = brandExpanded ? 2000 : 10000;
    const t = window.setTimeout(() => {
      setBrandExpanded((prev) => !prev);
    }, delay);
    return () => window.clearTimeout(t);
  }, [brandExpanded, brandHovered]);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.round(Math.min(100, Math.max(0, (window.scrollY / max) * 100))));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [currentRoute]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNav = (route: RoutePath) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-colors duration-200 border-b border-ui/40"
        style={{ backgroundColor: 'var(--navbar-bg)', paddingLeft: 'var(--section-padding)', paddingRight: 'var(--section-padding)' }}
      >
        <div className="flex items-center justify-between h-14 md:h-16 gap-4">
          {/* Left: Brand Wordmark (letters rearrange on hover like quang.studio) + Scroll Counter */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            onMouseEnter={() => setBrandHovered(true)}
            onMouseLeave={() => setBrandHovered(false)}
            onFocus={() => setBrandHovered(true)}
            onBlur={() => setBrandHovered(false)}
            className="flex items-center gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs shrink-0"
            aria-label="Go to Ibrahim home"
          >
            <img
              src="/ibrahim-logo.png"
              alt="Ibrahim logo"
              draggable={false}
              className="h-9 w-9 md:h-11 md:w-11 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3"
            />
            <span
              className="font-display text-sm md:text-[15px] tracking-tight text-foreground whitespace-nowrap shrink-0 inline-flex items-baseline"
              aria-hidden="true"
            >
              {BRAND_LETTERS.map((item, idx) => (
                <motion.span
                  key={`${item.char}-${idx}`}
                  animate={
                    brandExpanded
                      ? { x: 0, y: 0, rotate: 0, scale: 1 }
                      : { x: item.hx, y: item.hy, rotate: item.hr, scale: 1.04 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 20,
                    delay: idx * 0.02,
                  }}
                  className="inline-block origin-center"
                >
                  {item.char}
                </motion.span>
              ))}
            </span>
            <span
              className="hidden sm:inline-flex items-center justify-center min-w-[2.4rem] px-1.5 py-0.5 text-[11px] font-mono font-bold tabular-nums text-muted-foreground border-l border-ui/60 whitespace-nowrap shrink-0"
              aria-label={`Scroll progress ${scrollPct} percent`}
            >
              {scrollPct}
            </span>
          </button>

          {/* Right: Action + Menu (light mode only) */}
          <div className="flex items-center gap-2 shrink-0">
            <RollingButton
              label="Slide in fast"
              hoverLabel="Book a chat"
              onClick={() => handleNav('/contact')}
              size="sm"
              className="hidden sm:inline-flex md:h-10 md:px-4 md:text-xs"
            />

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="h-8 w-8 md:h-10 md:w-10 flex items-center justify-center cursor-pointer rounded-xs border border-border bg-background text-foreground hover:bg-foreground hover:text-background transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Slide-Down Dashed Menu Overlay (exact quang.studio pattern) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="fullscreen-menu"
            aria-label="Primary navigation"
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-0 z-40 pt-14 md:pt-16 bg-background flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex flex-col w-full flex-1 justify-center">
              {NAV_ITEMS.map((item, idx) => {
                const active = currentRoute === item.route;
                return (
                  <motion.button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.35, ease: EASE }}
                    className={`group w-full border-t last:border-b border-ui px-6 md:px-14 py-6 md:py-9 flex items-center justify-between cursor-pointer text-left transition-colors duration-200 ${
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-background text-foreground hover:bg-foreground hover:text-background'
                    }`}
                  >
                    <div className="flex items-center gap-6">
                      <span className="text-sm-medium opacity-50 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="type-h3">{item.label}</span>
                    </div>
                    <span className="font-mono text-sm md:text-base transition-transform duration-200 group-hover:translate-x-2">
                      {active ? 'YOU ARE HERE' : 'GO →'}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="px-6 md:px-14 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-ui text-sm-regular text-muted-foreground">
              <span>Banyumas, Indonesia · Arabic &amp; English</span>
              <span>ibrahimalgabr167@gmail.com</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
