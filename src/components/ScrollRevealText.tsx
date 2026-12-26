import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface ScrollRevealWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrollRevealWord({ word, progress, range }: ScrollRevealWordProps) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity, display: 'inline-block' }}>
      {word}
    </motion.span>
  );
}

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  breaksAfter?: number[];
  startOffset?: string;
  endOffset?: string;
}

export function ScrollRevealText({
  text,
  className = '',
  breaksAfter = [],
  startOffset = 'start 0.88',
  endOffset = 'center 0.45',
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [startOffset as 'start end', endOffset as 'center center'],
  });

  const words = text.split(' ');

  return (
    <h2 ref={ref} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        return (
          <span key={`${word}-${idx}`}>
            <ScrollRevealWord
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
            {breaksAfter.includes(idx) ? <br /> : ' '}
          </span>
        );
      })}
    </h2>
  );
}
