import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download } from 'lucide-react';
import {
  ORIGIN_MEDIA_ITEMS,
  EMOTION_STICKERS,
  RESUME_URL,
  RoutePath,
} from '../data/portfolioData';
import { AvatarSequenceCanvas } from '../components/AvatarSequenceCanvas';
import { RollingButton } from '../components/RollingButton';

interface AboutPageProps {
  onNavigate: (route: RoutePath) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeOriginIdx, setActiveOriginIdx] = useState<number>(0);

  return (
    <main className="w-full">
      {/* Mixed Muted / Solid README Headline */}
      <section className="section-container pt-32 md:pt-48 pb-10 md:pb-16 border-b border-ui">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="type-h2 max-w-6xl"
        >
          <span className="text-accent-foreground">A personal README file about </span>
          <span className="text-foreground">a consultant </span>
          <span className="text-accent-foreground">who left </span>
          <span className="text-foreground">Yemen for Indonesia</span>
          <span className="text-accent-foreground">, studied finance, and ended up turning </span>
          <span className="text-foreground">Excel + Empathy</span>
          <span className="text-accent-foreground"> into a whole career.</span>
        </motion.h1>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xs bg-primary text-black border border-foreground text-xs md:text-sm font-mono font-bold hover:bg-foreground hover:text-background transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Resume PDF
          </a>
          <span className="text-xs md:text-sm font-mono text-muted-foreground">
            Arabic (Native) · English (Full Professional Fluency) · Banyumas, ID
          </span>
        </div>
      </section>

      {/* 48-FRAME SCROLL-SCRUBBED IBRAHIM AVATAR SEQUENCE */}
      <AvatarSequenceCanvas />

      {/* 3-Column Dashed Grid with Sticky Headers */}
      <section className="w-full border-b border-ui bg-background">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Column 1: My origin story + original hover images */}
          <div className="flex flex-col md:col-span-4 border-b md:border-b-0 md:border-r border-ui">
            <div className="md:sticky md:top-16 md:z-10 bg-background border-b border-ui px-5 py-6 md:px-8 md:py-8 lg:px-12 lg:py-12">
              <h2 className="type-h3">My origin story</h2>
            </div>
            <div className="px-5 py-8 md:px-8 md:py-12 lg:px-12 lg:py-14 flex flex-col gap-6">
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Before education consulting even hit my radar, my path started at{' '}
                <strong className="text-foreground">Al-Nahda School in Yemen</strong>{' '}
                (2016–2019), earning a partial scholarship for academic performance.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Then came the big leap: moving to{' '}
                <strong className="text-foreground">Banyumas, Indonesia</strong> to pursue
                a Bachelor of Finance &amp; Accounting at{' '}
                <strong className="text-foreground">
                  Muhammadiyah University of Purwokerto
                </strong>
                .
              </p>

              {/* Original quang.studio origin interactive media switcher */}
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  {ORIGIN_MEDIA_ITEMS.map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      onMouseEnter={() => setActiveOriginIdx(idx)}
                      onClick={() => setActiveOriginIdx(idx)}
                      className={`px-3 py-1.5 text-xs font-mono font-bold border rounded-xs cursor-pointer transition-colors ${
                        activeOriginIdx === idx
                          ? 'bg-primary text-black border-foreground'
                          : 'bg-background text-foreground border-ui hover:border-foreground'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-ui bg-muted">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={ORIGIN_MEDIA_ITEMS[activeOriginIdx].image}
                      src={ORIGIN_MEDIA_ITEMS[activeOriginIdx].image}
                      alt={ORIGIN_MEDIA_ITEMS[activeOriginIdx].label}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: How I thrive now */}
          <div className="flex flex-col md:col-span-4 border-b md:border-b-0 md:border-r border-ui">
            <div className="md:sticky md:top-16 md:z-10 bg-background border-b border-ui px-5 py-6 md:px-8 md:py-8 lg:px-12 lg:py-12">
              <h2 className="type-h3">How I thrive now</h2>
            </div>
            <div className="px-5 py-8 md:px-8 md:py-12 lg:px-12 lg:py-14 flex flex-col gap-6">
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Four years inside{' '}
                <strong className="text-foreground">high-volume retail operations</strong>{' '}
                taught me fast how to read people, train new teammates, keep cash records
                tight, and cut stock discrepancies by{' '}
                <strong className="text-foreground">20%</strong>.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Alongside that, I ran{' '}
                <strong className="text-foreground">remote freelance advisory</strong> for
                small business owners and led{' '}
                <strong className="text-foreground">financial literacy workshops</strong>{' '}
                for youth and micro-entrepreneurs in both Arabic and Indonesian.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Now? I bring that exact blend of operational discipline and warm
                cross-cultural communication straight into{' '}
                <strong className="text-foreground">
                  student recruitment, onboarding, and client engagement
                </strong>
                .
              </p>
            </div>
          </div>

          {/* Column 3: Finance still haunts me */}
          <div className="flex flex-col md:col-span-4">
            <div className="md:sticky md:top-16 md:z-10 bg-background border-b border-ui px-5 py-6 md:px-8 md:py-8 lg:px-12 lg:py-12">
              <h2 className="type-h3">Finance still haunts me</h2>
            </div>
            <div className="px-5 py-8 md:px-8 md:py-12 lg:px-12 lg:py-14 flex flex-col gap-6">
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                The funny part is, I never actually left numbers behind—I just switched
                who they serve.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Before, it was inventory counts, daily cash reconciliation, and Excel
                audits. Now it is{' '}
                <strong className="text-foreground">
                  CRM hygiene, enquiry follow-ups, and multi-step student journeys
                </strong>
                . Both are about helping people get from Point A to Point B without
                feeling confused, ignored, or ghosted by the process.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Whether it&apos;s WhatsApp, email, or a live workshop room—clarity is the
                flex.
              </p>
              <div className="pt-4">
                <RollingButton
                  label="Work with me"
                  hoverLabel="Book a chat"
                  onClick={() => onNavigate('/contact')}
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Emotion Stickers Playground (Ibrahim's face cutouts + play/end triggers) */}
      <StickerPlayground />
    </main>
  );
}

const SCATTER_OFFSETS = [
  { x: '-26vw', y: '-18vh', r: -14 },
  { x: '18vw', y: '-22vh', r: 12 },
  { x: '-16vw', y: '14vh', r: 10 },
  { x: '24vw', y: '12vh', r: -12 },
];

function StickerPlayground() {
  const [playing, setPlaying] = useState(false);

  const faceStickers = EMOTION_STICKERS.filter((s) => s.kind === 'face');

  return (
    <section className="relative section-container py-16 md:py-24 border-b border-ui overflow-x-clip">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {EMOTION_STICKERS.map((sticker, idx) => {
          const isPlay = sticker.kind === 'play';
          const isEnd = sticker.kind === 'end';
          const isClickableTrigger = isPlay || isEnd;

          return (
            <motion.figure
              key={sticker.src}
              whileHover={{ y: -6, rotate: isEnd ? 4 : -2 }}
              whileTap={isClickableTrigger ? { scale: 0.94 } : undefined}
              transition={{ duration: 0.22 }}
              onClick={() => {
                if (isPlay) setPlaying(true);
                if (isEnd) setPlaying(false);
              }}
              className={`flex flex-col gap-2.5 border border-ui p-3 bg-background ${
                isClickableTrigger ? 'cursor-pointer hover:border-foreground' : ''
              } ${
                (isPlay && playing) || (isEnd && !playing)
                  ? 'ring-2 ring-primary'
                  : ''
              }`}
              role={isClickableTrigger ? 'button' : undefined}
              tabIndex={isClickableTrigger ? 0 : undefined}
              onKeyDown={(e) => {
                if (!isClickableTrigger) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isPlay) setPlaying(true);
                  if (isEnd) setPlaying(false);
                }
              }}
            >
              <div className="aspect-square w-full overflow-hidden bg-muted flex items-center justify-center p-2">
                <img
                  src={sticker.src}
                  alt={sticker.caption}
                  draggable={false}
                  className={`w-full h-full object-contain transition-opacity duration-300 ${
                    sticker.kind === 'face' && playing ? 'opacity-20 grayscale' : 'opacity-100'
                  }`}
                />
              </div>
              <figcaption className="text-[11px] font-mono text-muted-foreground leading-snug">
                {sticker.caption}
                {isPlay && !playing && (
                  <span className="block mt-1 text-foreground font-bold">
                    Tap to scatter →
                  </span>
                )}
                {isEnd && playing && (
                  <span className="block mt-1 text-foreground font-bold">
                    Tap to call back →
                  </span>
                )}
              </figcaption>
              <span className="sr-only">{idx + 1}</span>
            </motion.figure>
          );
        })}
      </div>

      {/* Floating Draggable Playground Layer triggered by "It's time to play ... Click me" */}
      <AnimatePresence>
        {playing && (
          <motion.div
            key="sticker-playground-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] pointer-events-none flex items-center justify-center"
          >
            {faceStickers.map((sticker, idx) => {
              const target = SCATTER_OFFSETS[idx % SCATTER_OFFSETS.length];
              return (
                <motion.div
                  key={`float-${sticker.src}`}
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
                    alt={sticker.caption}
                    draggable={false}
                    className="w-full h-auto drop-shadow-2xl pointer-events-none"
                  />
                </motion.div>
              );
            })}

            {/* Floating "Back to your seat, NOW!" peel sticker button */}
            <motion.button
              type="button"
              initial={{ scale: 0.4, opacity: 0, y: 80 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.4, opacity: 0, y: 80 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.16 }}
              whileHover={{ scale: 1.1, rotate: -6 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setPlaying(false)}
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
    </section>
  );
}
