import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export function emitCursorPill(text: string | null) {
  window.dispatchEvent(new CustomEvent('cursor-pill', { detail: { text } }));
}

export function CustomCursor() {
  const [text, setText] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const y = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX + 14);
      mouseY.set(e.clientY + 14);
      setVisible(true);
    };

    const handleLeave = () => {
      setVisible(false);
      setText(null);
    };

    const handlePill = (e: Event) => {
      const custom = e as CustomEvent<{ text: string | null }>;
      setText(custom.detail?.text ?? null);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('cursor-pill', handlePill);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('cursor-pill', handlePill);
    };
  }, [mouseX, mouseY]);

  return (
    <AnimatePresence>
      {visible && text && (
        <motion.div
          key="cursor-pill"
          className="fixed top-0 left-0 z-[9999] pointer-events-none select-none px-3 py-1.5 rounded-xs bg-primary text-primary-foreground border border-border text-[11px] font-mono font-bold tracking-wide uppercase shadow-md"
          style={{ x, y }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.75 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
