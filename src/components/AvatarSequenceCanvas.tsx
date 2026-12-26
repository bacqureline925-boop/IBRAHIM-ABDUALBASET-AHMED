import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FRAME_COUNT = 48;
const FRAME_URLS = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/images-sequence/ibrahim-avatar/${String(i).padStart(3, '0')}.webp`
);

export function AvatarSequenceCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start 60%', 'end 40%'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['12%', '-12%']);

  const drawFrame = (img: HTMLImageElement | undefined) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.complete || !img.naturalWidth) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const sw = cw / scale;
    const sh = ch / scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, cw, ch);
  };

  useEffect(() => {
    const loaded = FRAME_URLS.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    imagesRef.current = loaded;
    if (loaded[0]) {
      loaded[0].onload = () => drawFrame(loaded[0]);
      if (loaded[0].complete) drawFrame(loaded[0]);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(canvas.offsetWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.offsetHeight * dpr));
      const idx = Math.min(
        Math.floor(Math.max(0, Math.min(1, scrollYProgress.get())) * FRAME_COUNT),
        FRAME_COUNT - 1
      );
      drawFrame(imagesRef.current[idx]);
    });
    ro.observe(canvas);

    const unsub = scrollYProgress.on('change', (v) => {
      const idx = Math.min(
        Math.floor(Math.max(0, Math.min(1, v)) * FRAME_COUNT),
        FRAME_COUNT - 1
      );
      drawFrame(imagesRef.current[idx]);
    });

    return () => {
      ro.disconnect();
      unsub();
    };
  }, [scrollYProgress]);

  return (
    <div
      ref={wrapRef}
      className="relative overflow-hidden border-b border-ui bg-background"
      style={{ height: '100svh' }}
    >
      <motion.div
        style={{ y, scale: 1.18 }}
        className="absolute inset-0 will-change-transform"
      >
        <canvas
          ref={canvasRef}
          className="block w-full h-full"
          aria-label="Scroll-scrubbed Ibrahim portrait animation"
        />
      </motion.div>
    </div>
  );
}
