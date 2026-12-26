import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { SKILL_CARDS, SkillCardData } from '../data/portfolioData';
import { emitCursorPill } from './CustomCursor';

const EASE = [0.22, 1, 0.36, 1] as const;

interface SkillSlotProps {
  card: SkillCardData;
  isMatched: boolean;
  isMobile: boolean;
  onMatch: (id: string, force?: boolean) => void;
}

function SkillSlot({ card, isMatched, isMobile, onMatch }: SkillSlotProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const dragBtnRef = useRef<HTMLButtonElement>(null);
  const didDragRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [isOverTarget, setIsOverTarget] = useState(false);

  const { scrollYProgress } = useScroll({
    target: slotRef,
    offset: ['start 90%', 'center center'],
  });
  const enterY = useTransform(scrollYProgress, [0, 1], [120, 0]);

  useEffect(() => {
    if (!isMobile) return;
    return scrollYProgress.on('change', (v) => {
      if (v >= 0.99 && !isMatched) {
        onMatch(card.id, true);
      }
    });
  }, [isMobile, isMatched, scrollYProgress, card.id, onMatch]);

  const checkTargetOverlap = (): boolean => {
    const tEl = targetRef.current;
    const dEl = dragBtnRef.current;
    if (!tEl || !dEl) return false;
    const tRect = tEl.getBoundingClientRect();
    const dRect = dEl.getBoundingClientRect();
    const tCx = tRect.left + tRect.width / 2;
    const tCy = tRect.top + tRect.height / 2;
    const dCx = dRect.left + dRect.width / 2;
    const dCy = dRect.top + dRect.height / 2;
    const dist = Math.hypot(dCx - tCx, dCy - tCy);
    const snapRadius = Math.max(tRect.width, tRect.height) * 0.95;
    return dist <= snapRadius;
  };

  return (
    <div
      ref={slotRef}
      className="relative aspect-square w-full border-r border-b border-dashed border-border bg-background overflow-hidden select-none"
    >
      <AnimatePresence mode="wait">
        {!isMatched ? (
          <motion.div
            key="unmatched"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-0"
          >
            {/* Matching dotted-grid DROP IT HERE target slot */}
            <div
              ref={targetRef}
              className={`absolute inset-0 m-auto md:inset-auto md:top-5 md:right-5 md:m-0 flex flex-col items-center justify-center pointer-events-none select-none z-[1] transition-all duration-200 border border-dashed rounded-md px-3 py-2 text-center ${
                isOverTarget
                  ? 'scale-110 border-black bg-primary/70 text-black shadow-md'
                  : isDragging
                  ? 'scale-105 border-foreground/70 bg-primary/25 text-foreground'
                  : 'border-border/80 bg-[radial-gradient(rgba(0,0,0,0.16)_1px,transparent_1px)] [background-size:8px_8px] text-muted-foreground'
              }`}
              style={{ width: '44%', maxWidth: '168px', aspectRatio: '4 / 3' }}
            >
              <span className="font-display text-[11px] sm:text-xs md:text-sm tracking-tight leading-tight">
                DROP
                <br />
                IT HERE
              </span>
            </div>

            {/* Outer wrapper handles scroll entrance Y separately so drag never fights scroll */}
            <motion.div
              className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
              style={{ y: isMobile ? 0 : enterY }}
            >
              <motion.button
                ref={dragBtnRef}
                type="button"
                drag
                dragConstraints={slotRef}
                dragElastic={0.18}
                dragSnapToOrigin={!isOverTarget}
                whileHover={{ scale: 1.07, rotate: -2 }}
                whileTap={{ scale: 0.97, rotate: 2 }}
                whileDrag={{ scale: 1.12, zIndex: 50, rotate: 4 }}
                onDragStart={() => {
                  didDragRef.current = true;
                  setIsDragging(true);
                  emitCursorPill('DROP ON TARGET');
                }}
                onDrag={() => {
                  setIsOverTarget(checkTargetOverlap());
                }}
                onDragEnd={(_e, info) => {
                  const hit = checkTargetOverlap();
                  const pulledFar = Math.hypot(info.offset.x, info.offset.y) > 70;
                  setIsDragging(false);
                  setIsOverTarget(false);
                  emitCursorPill('DRAG AND DROP');
                  if (hit || pulledFar) {
                    onMatch(card.id, true);
                  }
                  window.setTimeout(() => {
                    didDragRef.current = false;
                  }, 60);
                }}
                onClick={() => {
                  if (didDragRef.current) return;
                  onMatch(card.id, true);
                }}
                aria-label={`Drag ${card.title} onto the target or click to reveal`}
                className="pointer-events-auto cursor-grab active:cursor-grabbing bg-transparent border-none p-0 flex items-center justify-center touch-none"
                style={{ width: `${card.imgSizePercent}%`, maxWidth: '215px' }}
              >
                <img
                  src={card.dragImg}
                  alt={card.title}
                  draggable={false}
                  className="w-full block drop-shadow-xl pointer-events-none select-none"
                />
              </motion.button>
            </motion.div>

            {/* Quiet title bottom-left */}
            <div className="absolute bottom-4 left-4 right-4 pointer-events-none z-10">
              <p className="text-xs md:text-sm font-mono font-bold text-foreground">
                {card.title}
              </p>
              <p className="text-[11px] font-mono text-muted-foreground truncate">
                {isOverTarget ? 'Release to unlock!' : card.subtitle}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="matched"
            type="button"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, ease: EASE }}
            onClick={() => onMatch(card.id, false)}
            onMouseEnter={() => emitCursorPill('CLICK TO RESET')}
            onMouseLeave={() => emitCursorPill('DRAG AND DROP')}
            className="absolute inset-0 w-full h-full cursor-pointer text-left overflow-hidden bg-foreground text-background ring-inset ring-2 ring-primary flex flex-col justify-between p-5 md:p-6"
          >
            {/* Subtle ledger dot grid in revealed finance card */}
            <div
              className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#e6fe7f_1px,transparent_1px)] [background-size:14px_14px]"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-start justify-between gap-3">
              {card.metric && (
                <span className="inline-block px-2.5 py-1 bg-primary text-black text-[10px] md:text-[11px] font-mono font-bold tracking-wider uppercase">
                  {card.metric}
                </span>
              )}
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/60">
                Click to reset
              </span>
            </div>

            <div className="relative z-10 flex items-center justify-center py-2">
              <img
                src={card.media}
                alt={card.title}
                draggable={false}
                className="w-[54%] max-w-[180px] object-contain drop-shadow-2xl rotate-[-3deg]"
              />
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-base md:text-lg leading-snug mb-1 text-white">
                {card.title}
              </h3>
              <p className="text-xs font-mono text-white/80 leading-relaxed">
                {card.detail}
              </p>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SkillBridgeBoard() {
  const [matched, setMatched] = useState<Record<string, boolean>>({});
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const toggleMatch = (id: string, force?: boolean) => {
    setMatched((prev) => ({ ...prev, [id]: force !== undefined ? force : !prev[id] }));
  };

  return (
    <div
      className="w-full mx-auto border-t border-dashed border-border"
      style={{ maxWidth: 4800 }}
      onMouseEnter={() => emitCursorPill('DRAG AND DROP')}
      onMouseLeave={() => emitCursorPill(null)}
    >
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-0 w-full">
        {SKILL_CARDS.map((card) => (
          <SkillSlot
            key={card.id}
            card={card}
            isMatched={Boolean(matched[card.id])}
            isMobile={isMobile}
            onMatch={toggleMatch}
          />
        ))}
      </div>
    </div>
  );
}
