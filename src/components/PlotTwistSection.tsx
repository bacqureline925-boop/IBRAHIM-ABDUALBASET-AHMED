import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, easeOut } from 'framer-motion';
import { RoutePath } from '../data/portfolioData';
import { ScrollRevealText } from './ScrollRevealText';
import { RollingButton } from './RollingButton';

interface PlotTwistSectionProps {
  onNavigate: (route: RoutePath) => void;
}

const KNIFE_FRAMES = Array.from(
  { length: 30 },
  (_, i) => `/images-sequence/knife/${String(i + 1).padStart(4, '0')}.webp`
);

const PENCIL_IMG = '/images-ibrahim/pencil-chalk.png';
const CUP_IMG = '/images-ibrahim/cup-chalk.png';
const BUCKET_IMG = '/images-ibrahim/bucket-chalk.png';

function drawFrame(
  canvas: HTMLCanvasElement | null,
  frames: HTMLImageElement[],
  idx: number
) {
  if (!canvas) return;
  const clamped = Math.max(0, Math.min(frames.length - 1, idx));
  const img = frames[clamped];
  if (!img || !img.complete || !img.naturalWidth) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  try {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  } catch {
    // ignore transient image decode errors
  }
}

export function PlotTwistSection({ onNavigate }: PlotTwistSectionProps) {
  const [isMobile, setIsMobile] = useState(false);
  const isMobileRef = useRef(false);

  const [pencilKick, setPencilKick] = useState(0);
  const [cupKick, setCupKick] = useState(0);
  const [bucketKick, setBucketKick] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const knifeCanvas = useRef<HTMLCanvasElement>(null);
  const knifeImgs = useRef<HTMLImageElement[]>([]);
  const knifePlaying = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);
    isMobileRef.current = mq.matches;
    const handler = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
      isMobileRef.current = e.matches;
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const size = isMobile ? 480 : 960;
    if (knifeCanvas.current) {
      knifeCanvas.current.width = size;
      knifeCanvas.current.height = size;
    }
  }, [isMobile]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: isMobile ? ['start end', 'end start'] : ['start start', 'end end'],
  });

  // 3D transforms for center serrated receipt card
  const cardScale = useTransform(scrollYProgress, [0, 0.75], [3, 1], { ease: easeOut });
  const cardX = useTransform(scrollYProgress, [0, 0.75], [2000, 0], { ease: easeOut });
  const cardY = useTransform(scrollYProgress, [0, 0.75], [-60, 0], { ease: easeOut });
  const cardRotate = useTransform(scrollYProgress, [0, 0.75], [-25, -2], { ease: easeOut });
  const cardRotateY = useTransform(scrollYProgress, [0, 0.75], [60, 2], { ease: easeOut });
  const cardRotateX = useTransform(scrollYProgress, [0, 0.75], [30, 0], { ease: easeOut });
  const cardSkewX = useTransform(scrollYProgress, [0, 0.75], [14, 0], { ease: easeOut });

  // 4 flying 3D object paths (scale 5 -> 2)
  const knifeScale = useTransform(scrollYProgress, [0.15, 0.8], [5, 2], { ease: easeOut });
  const knifeX = useTransform(scrollYProgress, [0.15, 0.8], [-1500, -300], { ease: easeOut });
  const knifeY = useTransform(scrollYProgress, [0.15, 0.8], [800, -150], { ease: easeOut });
  const knifeRot = useTransform(scrollYProgress, [0.15, 0.8], [200, 0], { ease: easeOut });

  const pencilScale = useTransform(scrollYProgress, [0.15, 0.8], [5, 2], { ease: easeOut });
  const pencilX = useTransform(scrollYProgress, [0.15, 0.8], [1000, 500], { ease: easeOut });
  const pencilY = useTransform(scrollYProgress, [0.15, 0.8], [1500, 150], { ease: easeOut });
  const pencilRot = useTransform(scrollYProgress, [0.15, 0.8], [-200, 0], { ease: easeOut });
  const pencilTiltY = useTransform(scrollYProgress, [0.2, 1], [-22, 18]);

  const cupScale = useTransform(scrollYProgress, [0.15, 0.8], [5, 2], { ease: easeOut });
  const cupX = useTransform(scrollYProgress, [0.15, 0.8], [0, -100], { ease: easeOut });
  const cupY = useTransform(scrollYProgress, [0.15, 0.8], [-1500, 240], { ease: easeOut });
  const cupRot = useTransform(scrollYProgress, [0.15, 0.8], [200, 0], { ease: easeOut });
  const cupTiltY = useTransform(scrollYProgress, [0.2, 1], [18, -16]);

  const bucketScale = useTransform(scrollYProgress, [0.15, 0.8], [5, 2], { ease: easeOut });
  const bucketX = useTransform(scrollYProgress, [0.15, 0.8], [0, 300], { ease: easeOut });
  const bucketY = useTransform(scrollYProgress, [0.15, 0.8], [1500, -240], { ease: easeOut });
  const bucketRot = useTransform(scrollYProgress, [0.15, 0.8], [-200, 0], { ease: easeOut });
  const bucketTiltY = useTransform(scrollYProgress, [0.2, 1], [-18, 16]);

  const playKnifeBounce = () => {
    if (knifePlaying.current) return;
    knifePlaying.current = true;
    const norm = isMobileRef.current
      ? Math.min(Math.max(0, scrollYProgress.get()), 1)
      : Math.min(Math.max(0, (scrollYProgress.get() - 0.5) / 0.5), 1);
    const startFrame = Math.min(Math.floor(norm * 30), 29);
    let current = startFrame;
    let dir = -1;
    let lastTime = 0;

    const step = (now: number) => {
      if (now - lastTime >= 41.67) {
        drawFrame(knifeCanvas.current, knifeImgs.current, current);
        current += dir;
        if (current < 0) {
          current = 0;
          dir = 1;
        } else if (current > startFrame) {
          drawFrame(knifeCanvas.current, knifeImgs.current, startFrame);
          knifePlaying.current = false;
          return;
        }
        lastTime = now;
      }
      window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };

  useEffect(() => {
    knifeImgs.current = KNIFE_FRAMES.map((u) => {
      const img = new Image();
      img.src = u;
      return img;
    });
    if (knifeImgs.current[0]) {
      knifeImgs.current[0].onload = () => drawFrame(knifeCanvas.current, knifeImgs.current, 0);
      if (knifeImgs.current[0].complete) drawFrame(knifeCanvas.current, knifeImgs.current, 0);
    }
  }, []);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      const norm = isMobileRef.current
        ? Math.min(Math.max(0, v), 1)
        : Math.min(Math.max(0, (v - 0.5) / 0.5), 1);
      const frame = Math.min(Math.floor(norm * 30), 29);
      if (!knifePlaying.current) drawFrame(knifeCanvas.current, knifeImgs.current, frame);
    });
    return () => unsub();
  }, [scrollYProgress]);

  const receiptCard = (
    <div className="w-full flex flex-col gap-0 shadow-2xl">
      <div
        className="w-full h-2"
        style={{
          backgroundImage: "url('/Triangle.svg')",
          backgroundRepeat: 'repeat-x',
          backgroundSize: '16px 8px',
        }}
        aria-hidden="true"
      />
      <div className="w-full p-6 flex flex-col gap-4 bg-foreground text-background rounded-none">
        <span className="text-base-bold text-background">ABOUT ME</span>
        <p className="text-base-regular text-background leading-relaxed">
          I moved from Yemen to Indonesia to pursue a Bachelor of Finance &amp; Accounting at Muhammadiyah University of Purwokerto. Somewhere between daily retail audits, freelance consulting, and cash-flow planning, I discovered my real lane: turning messy numbers into confident business decisions.
        </p>
        <p className="text-base-regular text-background leading-relaxed">
          Ultimately, my mission stays locked in — understanding what businesses and clients actually need, keeping financial records airtight, and delivering real trust across Arabic and English.
        </p>
        <RollingButton
          label="Go deep into Ibrahim"
          hoverLabel="Go deep into Ibrahim"
          onClick={() => onNavigate('/about')}
          variant="inverted"
          size="md"
          className="self-end mt-4"
        />
      </div>
      <div
        className="w-full h-2"
        style={{
          backgroundImage: "url('/Triangle.svg')",
          backgroundRepeat: 'repeat-x',
          backgroundSize: '16px 8px',
          transform: 'scaleY(-1)',
        }}
        aria-hidden="true"
      />
    </div>
  );

  if (isMobile) {
    return (
      <section ref={sectionRef} className="relative flex flex-col items-center pt-28 pb-0 overflow-hidden">
        <div className="relative z-10 px-2">
          <ScrollRevealText
            text="WHO KNEW MY CAREER WOULD TAKE A PLOT TWIST?"
            className="type-h2 text-center"
            breaksAfter={[1, 3, 5]}
          />
        </div>

        <div
          className="relative"
          style={{ width: 'calc(100% - 16px)', height: '60vw', marginTop: 80 }}
        >
          <canvas
            ref={knifeCanvas}
            width={480}
            height={480}
            onClick={playKnifeBounce}
            style={{
              position: 'absolute',
              width: '55%',
              aspectRatio: '1 / 1',
              top: '5%',
              left: '-20%',
              transform: 'rotate(-15deg)',
              zIndex: 4,
            }}
            className="cursor-pointer object-contain"
          />
          <motion.img
            key={`m-pencil-${pencilKick}`}
            src={PENCIL_IMG}
            alt="It's Ibrahim 3D chalk pencil"
            draggable={false}
            onClick={() => setPencilKick((k) => k + 1)}
            initial={pencilKick > 0 ? { rotate: 24, scale: 1.08 } : false}
            animate={{ rotate: 12, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            style={{
              position: 'absolute',
              width: '55%',
              aspectRatio: '1 / 1',
              top: '5%',
              right: '-20%',
              zIndex: 3,
            }}
            className="cursor-pointer object-contain select-none"
          />
          <motion.img
            key={`m-cup-${cupKick}`}
            src={CUP_IMG}
            alt="Still Ibrahim 3D chalk cup with straw"
            draggable={false}
            onClick={() => setCupKick((k) => k + 1)}
            initial={cupKick > 0 ? { rotate: -20, scale: 1.08 } : false}
            animate={{ rotate: -6, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            style={{
              position: 'absolute',
              width: '55%',
              aspectRatio: '1 / 1',
              top: '5%',
              left: '10%',
              zIndex: 2,
            }}
            className="cursor-pointer object-contain select-none"
          />
          <motion.img
            key={`m-bucket-${bucketKick}`}
            src={BUCKET_IMG}
            alt="Still Ibrahim 3D chalk paint bucket"
            draggable={false}
            onClick={() => setBucketKick((k) => k + 1)}
            initial={bucketKick > 0 ? { rotate: 34, scale: 1.08 } : false}
            animate={{ rotate: 20, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            style={{
              position: 'absolute',
              width: '55%',
              aspectRatio: '1 / 1',
              top: '5%',
              right: '8%',
              zIndex: 1,
            }}
            className="cursor-pointer object-contain select-none"
          />
        </div>

        <div
          className="relative z-10 flex flex-col gap-0"
          style={{ width: 'calc(100% - 16px)', marginTop: 80 }}
        >
          {receiptCard}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative h-[200vh]">
      <div
        className="app-sticky-screen overflow-hidden flex items-center justify-center"
        style={{ perspective: '900px' }}
      >
        {/* Layer 1: Scroll-revealed headline behind flying card */}
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <ScrollRevealText
            text="WHO KNEW MY CAREER WOULD TAKE A PLOT TWIST?"
            className="type-h2 text-center"
            breaksAfter={[3]}
          />
        </div>

        {/* Layer 2: Center black serrated receipt card in 3D perspective */}
        <motion.div
          style={{
            scale: cardScale,
            x: cardX,
            y: cardY,
            rotate: cardRotate,
            rotateY: cardRotateY,
            rotateX: cardRotateX,
            skewX: cardSkewX,
            position: 'relative',
            zIndex: 10,
            width: '30%',
            minWidth: '300px',
            maxWidth: '460px',
            display: 'flex',
            flexDirection: 'column',
            gap: 0,
          }}
          className="will-change-transform"
        >
          {receiptCard}
        </motion.div>

        {/* Layer 3: 4 Flying 3D objects — crisp, zero distortion, Ibrahim stickers */}
        <motion.canvas
          ref={knifeCanvas}
          width={960}
          height={960}
          onMouseEnter={playKnifeBounce}
          style={{
            scale: knifeScale,
            x: knifeX,
            y: knifeY,
            rotate: knifeRot,
            position: 'absolute',
            width: 'min(28vw, 320px)',
            height: 'min(28vw, 320px)',
            aspectRatio: '1 / 1',
            zIndex: 9,
            filter: 'drop-shadow(8px 4px 1px rgba(0,0,0,0.004))',
          }}
          className="cursor-pointer will-change-transform object-contain"
        />

        <motion.div
          onMouseEnter={() => setPencilKick((k) => k + 1)}
          style={{
            scale: pencilScale,
            x: pencilX,
            y: pencilY,
            rotate: pencilRot,
            rotateY: pencilTiltY,
            position: 'absolute',
            width: 'min(28vw, 320px)',
            height: 'min(28vw, 320px)',
            aspectRatio: '1 / 1',
            zIndex: 9,
            transformStyle: 'preserve-3d',
          }}
          className="cursor-pointer will-change-transform"
        >
          <motion.img
            key={`d-pencil-${pencilKick}`}
            src={PENCIL_IMG}
            alt="It's Ibrahim 3D chalk pencil"
            draggable={false}
            initial={pencilKick > 0 ? { rotate: -14, scale: 1.07 } : false}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
            className="w-full h-full object-contain select-none"
          />
        </motion.div>

        <motion.div
          onMouseEnter={() => setCupKick((k) => k + 1)}
          style={{
            scale: cupScale,
            x: cupX,
            y: cupY,
            rotate: cupRot,
            rotateY: cupTiltY,
            position: 'absolute',
            width: 'min(28vw, 320px)',
            height: 'min(28vw, 320px)',
            aspectRatio: '1 / 1',
            zIndex: 9,
            transformStyle: 'preserve-3d',
          }}
          className="cursor-pointer will-change-transform"
        >
          <motion.img
            key={`d-cup-${cupKick}`}
            src={CUP_IMG}
            alt="Still Ibrahim 3D chalk cup with straw"
            draggable={false}
            initial={cupKick > 0 ? { rotate: 14, scale: 1.07 } : false}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
            className="w-full h-full object-contain select-none"
          />
        </motion.div>

        <motion.div
          onMouseEnter={() => setBucketKick((k) => k + 1)}
          style={{
            scale: bucketScale,
            x: bucketX,
            y: bucketY,
            rotate: bucketRot,
            rotateY: bucketTiltY,
            position: 'absolute',
            width: 'min(28vw, 320px)',
            height: 'min(28vw, 320px)',
            aspectRatio: '1 / 1',
            zIndex: 9,
            transformStyle: 'preserve-3d',
          }}
          className="cursor-pointer will-change-transform"
        >
          <motion.img
            key={`d-bucket-${bucketKick}`}
            src={BUCKET_IMG}
            alt="Still Ibrahim 3D chalk paint bucket"
            draggable={false}
            initial={bucketKick > 0 ? { rotate: -14, scale: 1.07 } : false}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
            className="w-full h-full object-contain select-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
