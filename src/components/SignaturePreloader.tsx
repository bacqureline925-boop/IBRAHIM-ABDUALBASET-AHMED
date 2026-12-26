import { useEffect, useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SIGNATURE_PATHS,
  SIGNATURE_STROKE_WIDTH,
  SIGNATURE_TOTAL_LENGTH,
  SIGNATURE_VIEWBOX,
} from '../data/signaturePaths';

interface SignaturePreloaderProps {
  onComplete?: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SignaturePreloader({ onComplete }: SignaturePreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const strokeSegments = useMemo(() => {
    let acc = 0;
    return SIGNATURE_PATHS.map((p) => {
      const start = acc / SIGNATURE_TOTAL_LENGTH;
      acc += p.len;
      const end = acc / SIGNATURE_TOTAL_LENGTH;
      return { d: p.d, len: p.len, start, end };
    });
  }, []);

  useEffect(() => {
    // Lock scrolling only while the preloader curtain is visible, always restoring on finish/unmount
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const restoreScroll = () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };

    // Always pin the page at the very top of the Hero section while loading
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setProgress(100);
      const t = window.setTimeout(() => {
        restoreScroll();
        setDone(true);
        onCompleteRef.current?.();
      }, 450);
      return () => {
        window.clearTimeout(t);
        restoreScroll();
      };
    }

    // Unhurried, deliberate pen-on-paper pacing (4.2s draw + 0.75s hold at 100%)
    const durationMs = 4200;
    const holdAt100Ms = 750;
    const startTime = Date.now();
    let finished = false;
    let finishTimer = 0;

    const completeNow = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      finishTimer = window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        restoreScroll();
        setDone(true);
        onCompleteRef.current?.();
      }, holdAt100Ms);
    };

    // Smooth ease-in-out curve so strokes flow naturally without rushing
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const timer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const raw = Math.min(1, elapsed / durationMs);
      const eased = raw * 0.45 + easeInOutCubic(raw) * 0.55;
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);
      if (raw >= 1) {
        window.clearInterval(timer);
        completeNow();
      }
    }, 32);

    // Safety guard longer than the full animation so it never cuts off early
    const hardGuard = window.setTimeout(() => {
      window.clearInterval(timer);
      completeNow();
    }, durationMs + holdAt100Ms + 1000);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(hardGuard);
      window.clearTimeout(finishTimer);
      restoreScroll();
    };
  }, []);

  const norm = progress / 100;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="signature-preloader"
          role="status"
          aria-live="polite"
          aria-label={`Loading Ibrahim ${progress} percent`}
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: EASE }}
          className="fixed inset-0 z-[120] bg-white text-black flex flex-col items-center justify-center px-6 select-none"
        >
          <div className="w-full max-w-[320px] sm:max-w-[420px] md:max-w-[500px] aspect-[1390/1132] relative flex items-center justify-center">
            <svg
              viewBox={SIGNATURE_VIEWBOX}
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              <g opacity="0.1">
                {strokeSegments.map((seg, i) => (
                  <path
                    key={`bg-${i}`}
                    d={seg.d}
                    fill="none"
                    stroke="#000000"
                    strokeWidth={SIGNATURE_STROKE_WIDTH}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              <g>
                {strokeSegments.map((seg, i) => {
                  const span = Math.max(0.0001, seg.end - seg.start);
                  const local = Math.max(0, Math.min(1, (norm - seg.start) / span));
                  if (local <= 0) return null;
                  return (
                    <path
                      key={`fg-${i}`}
                      d={seg.d}
                      fill="none"
                      stroke="#000000"
                      strokeWidth={SIGNATURE_STROKE_WIDTH}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={seg.len}
                      strokeDashoffset={seg.len * (1 - local)}
                    />
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="mt-6 w-full max-w-[260px] sm:max-w-[320px] flex flex-col gap-2.5">
            <div className="w-full h-px bg-black/15 overflow-hidden">
              <div
                className="h-full bg-black transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs font-mono font-bold tracking-wider uppercase text-black/55">
              <span>Ibrahim</span>
              <span className="tabular-nums text-black">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
