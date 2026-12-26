import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface SvgStrokeTransitionProps {
  active: boolean;
  onMidpoint: () => void;
  onComplete: () => void;
}

const STROKE_RIBBONS = [
  {
    d: 'M -120 110 C 320 -120, 1080 340, 1600 90',
    stroke: '#000000',
    width: 340,
  },
  {
    d: 'M -160 320 C 380 120, 1020 560, 1620 280',
    stroke: '#e6fe7f',
    width: 320,
  },
  {
    d: 'M -140 520 C 360 300, 1060 720, 1640 480',
    stroke: '#000000',
    width: 360,
  },
  {
    d: 'M -150 740 C 340 520, 1040 960, 1620 690',
    stroke: '#e6fe7f',
    width: 340,
  },
  {
    d: 'M -160 920 C 420 660, 1060 1120, 1640 880',
    stroke: '#000000',
    width: 360,
  },
];

/**
 * Cascading SVG stroke wipe transition inspired by Codegrid's scroll/content-swap
 * SVG transition (youtu.be/2iFqs0MmSs4): staggered curved SVG strokes sweep across
 * the screen, secretly swap the underlying route/section while fully masked, and
 * sweep off the opposite edge to reveal the new view.
 */
export function SvgStrokeTransition({
  active,
  onMidpoint,
  onComplete,
}: SvgStrokeTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const backdropRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const onMidpointRef = useRef(onMidpoint);
  const onCompleteRef = useRef(onComplete);
  onMidpointRef.current = onMidpoint;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!active) return;

    const paths = pathRefs.current.filter((p): p is SVGPathElement => p !== null);
    if (!paths.length) {
      onMidpointRef.current();
      onCompleteRef.current();
      return;
    }

    const lengths = paths.map((p) => {
      try {
        return Math.ceil(p.getTotalLength());
      } catch {
        return 2200;
      }
    });

    // Reset strokes offscreen to the left
    paths.forEach((p, i) => {
      const len = lengths[i];
      gsap.set(p, {
        strokeDasharray: `${len} ${len}`,
        strokeDashoffset: len,
      });
    });

    if (backdropRef.current) {
      gsap.set(backdropRef.current, { opacity: 0 });
    }
    if (labelRef.current) {
      gsap.set(labelRef.current, { opacity: 0, y: 14 });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onCompleteRef.current();
      },
    });

    // Phase 1: Cascading SVG strokes sweep across to mask the viewport
    tl.to(
      paths,
      {
        strokeDashoffset: 0,
        duration: 0.44,
        stagger: 0.04,
        ease: 'power3.inOut',
      },
      0
    );

    if (backdropRef.current) {
      tl.to(
        backdropRef.current,
        { opacity: 1, duration: 0.14, ease: 'power1.out' },
        0.34
      );
    }

    if (labelRef.current) {
      tl.to(
        labelRef.current,
        { opacity: 1, y: 0, duration: 0.18, ease: 'power2.out' },
        0.32
      );
    }

    // Secret midpoint swap while the viewport is 100% masked
    tl.add(() => {
      onMidpointRef.current();
    }, 0.50);

    if (labelRef.current) {
      tl.to(
        labelRef.current,
        { opacity: 0, y: -14, duration: 0.18, ease: 'power2.in' },
        0.58
      );
    }

    if (backdropRef.current) {
      tl.to(
        backdropRef.current,
        { opacity: 0, duration: 0.16, ease: 'power1.in' },
        0.60
      );
    }

    // Phase 2: Strokes sweep out off the right edge to unveil the new section
    tl.to(
      paths,
      {
        strokeDashoffset: (i: number) => -lengths[i],
        duration: 0.46,
        stagger: 0.04,
        ease: 'power3.inOut',
      },
      0.58
    );

    return () => {
      tl.kill();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none overflow-hidden flex items-center justify-center"
    >
      {/* Solid fill flash behind ribbons strictly at midpoint coverage so zero gaps leak */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-black opacity-0"
      />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        {STROKE_RIBBONS.map((ribbon, i) => (
          <path
            key={i}
            ref={(el) => {
              pathRefs.current[i] = el;
            }}
            d={ribbon.d}
            fill="none"
            stroke={ribbon.stroke}
            strokeWidth={ribbon.width}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>

      <span
        ref={labelRef}
        className="relative z-10 font-display text-3xl md:text-5xl text-white tracking-tight mix-blend-difference select-none"
      >
        Ibrahim
      </span>
    </div>
  );
}
