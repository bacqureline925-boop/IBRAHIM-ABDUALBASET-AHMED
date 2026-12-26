import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { RoutePath } from '../data/portfolioData';

interface ScrollStickerPopupProps {
  route: RoutePath;
}

interface StickerMoment {
  id: string;
  minPct: number;
  maxPct: number;
  img: string;
  message: string;
  tag: string;
  tilt: number;
}

const HOME_MOMENTS: StickerMoment[] = [
  {
    id: 'home-why',
    minPct: 16,
    maxPct: 38,
    img: '/images-ibrahim/why.png',
    message: 'Wait... how did finance turn into my plot twist?',
    tag: 'PLOT TWIST',
    tilt: -5,
  },
  {
    id: 'home-angry',
    minPct: 39,
    maxPct: 60,
    img: '/images-ibrahim/angry.png',
    message: 'Drag a finance sticker already. Don’t make me audit you.',
    tag: 'SKILL BRIDGE',
    tilt: 4,
  },
  {
    id: 'home-hopeless',
    minPct: 61,
    maxPct: 81,
    img: '/images-ibrahim/hopeless.png',
    message: 'Me reading unorganized receipts before I fix them.',
    tag: 'RECEIPTS',
    tilt: -4,
  },
  {
    id: 'home-sad',
    minPct: 82,
    maxPct: 100,
    img: '/images-ibrahim/sad.png',
    message: 'Scrolling past the footer without saying hi? Really?',
    tag: 'WAIT UP',
    tilt: 5,
  },
];

const ABOUT_MOMENTS: StickerMoment[] = [
  {
    id: 'about-why',
    minPct: 12,
    maxPct: 40,
    img: '/images-ibrahim/why.png',
    message: 'Wait why is there no inventory log?',
    tag: 'ORIGIN STORY',
    tilt: -4,
  },
  {
    id: 'about-hopeless',
    minPct: 41,
    maxPct: 68,
    img: '/images-ibrahim/hopeless.png',
    message: 'Me trying to read unorganized receipts.',
    tag: 'HOW I THRIVE',
    tilt: 4,
  },
  {
    id: 'about-angry',
    minPct: 69,
    maxPct: 100,
    img: '/images-ibrahim/angry.png',
    message: 'When spreadsheets mismatch by $0.01.',
    tag: 'STILL NUMBERS',
    tilt: -5,
  },
];

const WORK_MOMENTS: StickerMoment[] = [
  {
    id: 'work-hopeless',
    minPct: 10,
    maxPct: 55,
    img: '/images-ibrahim/hopeless.png',
    message: 'No fluff here — just real audits & outcomes.',
    tag: 'PROOF',
    tilt: -4,
  },
  {
    id: 'work-angry',
    minPct: 56,
    maxPct: 100,
    img: '/images-ibrahim/angry.png',
    message: 'Stock discrepancy down 20%. You’re welcome.',
    tag: 'RESULTS',
    tilt: 4,
  },
];

const CONTACT_MOMENTS: StickerMoment[] = [
  {
    id: 'contact-sad',
    minPct: 5,
    maxPct: 100,
    img: '/images-ibrahim/sad.png',
    message: 'Still thinking about hitting send? Slide in already.',
    tag: 'SAY HI',
    tilt: -4,
  },
];

const SCATTER_OFFSETS = [
  { x: '-26vw', y: '-18vh', r: -14 },
  { x: '18vw', y: '-22vh', r: 12 },
  { x: '-16vw', y: '14vh', r: 10 },
  { x: '24vw', y: '12vh', r: -12 },
];

const ALL_FACE_STICKERS = [
  { src: '/images-ibrahim/angry.png', alt: 'Angry Ibrahim sticker' },
  { src: '/images-ibrahim/hopeless.png', alt: 'Disappointed Ibrahim sticker' },
  { src: '/images-ibrahim/sad.png', alt: 'Crying Ibrahim sticker' },
  { src: '/images-ibrahim/why.png', alt: 'Shocked Ibrahim sticker' },
];

function getMomentsForRoute(route: RoutePath): StickerMoment[] {
  if (route === '/about') return ABOUT_MOMENTS;
  if (route === '/work') return WORK_MOMENTS;
  if (route === '/contact') return CONTACT_MOMENTS;
  return HOME_MOMENTS;
}

/**
 * Scroll-reactive popping emotion sticker companion inspired by quang.studio:
 * pops up from the bottom corner stating a contextual line as the user scrolls
 * through each major section, and lets users trigger the draggable sticker scatter.
 */
export function ScrollStickerPopup({ route }: ScrollStickerPopupProps) {
  const [activeMoment, setActiveMoment] = useState<StickerMoment | null>(null);
  const [dismissedId, setDismissedId] = useState<string | null>(null);
  const [playgroundOpen, setPlaygroundOpen] = useState(false);
  const lastPctRef = useRef(0);

  useEffect(() => {
    setDismissedId(null);
    setActiveMoment(null);
    setPlaygroundOpen(false);
    lastPctRef.current = 0;

    const moments = getMomentsForRoute(route);

    const evaluateScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max <= 0 ? (route === '/contact' ? 10 : 0) : Math.round((window.scrollY / max) * 100);
      lastPctRef.current = pct;

      const match = moments.find((m) => pct >= m.minPct && pct <= m.maxPct) || null;
      setActiveMoment((prev) => {
        if (prev?.id === match?.id) return prev;
        return match;
      });
    };

    const timer = window.setTimeout(evaluateScroll, 250);
    window.addEventListener('scroll', evaluateScroll, { passive: true });
    window.addEventListener('resize', evaluateScroll);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', evaluateScroll);
      window.removeEventListener('resize', evaluateScroll);
    };
  }, [route]);

  const visibleMoment =
    activeMoment && activeMoment.id !== dismissedId && !playgroundOpen
      ? activeMoment
      : null;

  return (
    <>
      <AnimatePresence mode="wait">
        {visibleMoment && (
          <motion.div
            key={visibleMoment.id}
            initial={{ opacity: 0, y: 90, scale: 0.72, rotate: visibleMoment.tilt * 2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 70, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-18 right-3 lg:bottom-5 lg:right-5 z-40 flex flex-col items-end gap-2 max-w-[260px] sm:max-w-[290px] pointer-events-none select-none"
          >
            {/* Editorial dashed speech bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.12, type: 'spring', stiffness: 300, damping: 22 }}
              className="pointer-events-auto relative border border-dashed border-foreground bg-background text-foreground px-3.5 py-2.5 shadow-lg"
            >
              <div className="flex items-center justify-between gap-3 mb-1">
                <span className="inline-block px-1.5 py-0.5 bg-primary text-black text-[9px] font-mono font-bold tracking-wider uppercase">
                  {visibleMoment.tag}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPlaygroundOpen(true)}
                    className="text-[9px] font-mono font-bold uppercase tracking-wider underline underline-offset-2 text-foreground hover:bg-primary px-1 cursor-pointer"
                    aria-label="Open sticker playground"
                  >
                    Play
                  </button>
                  <button
                    type="button"
                    onClick={() => setDismissedId(visibleMoment.id)}
                    className="p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
                    aria-label="Dismiss popup sticker"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <p className="text-[11px] sm:text-xs font-mono leading-snug text-foreground">
                {visibleMoment.message}
              </p>
              {/* Little speech pointer toward sticker head */}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 right-10 w-3 h-3 bg-background border-r border-b border-dashed border-foreground rotate-45"
              />
            </motion.div>

            {/* Popping crinkled neon-lime Ibrahim head sticker */}
            <motion.button
              type="button"
              onClick={() => setPlaygroundOpen(true)}
              whileHover={{ scale: 1.1, rotate: visibleMoment.tilt * -1.4 }}
              whileTap={{ scale: 0.94 }}
              style={{ rotate: visibleMoment.tilt }}
              aria-label={`${visibleMoment.message} — click to play with stickers`}
              className="pointer-events-auto cursor-pointer bg-transparent border-none p-0 w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 drop-shadow-xl"
            >
              <img
                src={visibleMoment.img}
                alt={visibleMoment.message}
                draggable={false}
                className="w-full h-full object-contain pointer-events-none"
              />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive scatter playground triggered from any popping sticker */}
      <AnimatePresence>
        {playgroundOpen && (
          <motion.div
            key="global-sticker-playground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] pointer-events-none flex items-center justify-center"
          >
            {ALL_FACE_STICKERS.map((sticker, idx) => {
              const target = SCATTER_OFFSETS[idx % SCATTER_OFFSETS.length];
              return (
                <motion.div
                  key={`global-float-${sticker.src}`}
                  drag
                  dragElastic={0.18}
                  dragMomentum={false}
                  initial={{ scale: 0.25, opacity: 0, x: 0, y: 120, rotate: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    x: target.x,
                    y: target.y,
                    rotate: target.r,
                  }}
                  exit={{ scale: 0.2, opacity: 0, x: 0, y: 120, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.12, zIndex: 90 }}
                  whileDrag={{ scale: 1.18, zIndex: 95, rotate: 0 }}
                  className="absolute pointer-events-auto cursor-grab active:cursor-grabbing w-32 sm:w-40 md:w-48 select-none touch-none"
                >
                  <img
                    src={sticker.src}
                    alt={sticker.alt}
                    draggable={false}
                    className="w-full h-auto drop-shadow-2xl pointer-events-none"
                  />
                </motion.div>
              );
            })}

            <motion.button
              type="button"
              initial={{ scale: 0.4, opacity: 0, y: 80 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.4, opacity: 0, y: 80 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.14 }}
              whileHover={{ scale: 1.1, rotate: -6 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setPlaygroundOpen(false)}
              aria-label="Send stickers back to their seats"
              className="fixed bottom-6 right-6 pointer-events-auto cursor-pointer bg-transparent border-none p-0 w-24 h-24 md:w-28 md:h-28 drop-shadow-2xl"
            >
              <img
                src="/end.webp"
                alt="Back to your seat, NOW!"
                draggable={false}
                className="w-full h-full object-contain pointer-events-none"
              />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
