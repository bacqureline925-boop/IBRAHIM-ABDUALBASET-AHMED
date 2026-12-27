import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface MosaicTile {
  x: number;
  y: number;
  color: string;
  time: number;
  life: number;
}

/**
 * Exact quang.studio interactive video canvas: renders the spliced hero showcase
 * reel (Ibrahim intro replacing only the sunglasses/drink opening + original
 * showcase reel intact) onto a canvas and spawns fading pixelated RGB tiles on
 * mousemove hover and scroll.
 */
function InteractiveVideoCanvas({ videoSources }: { videoSources: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!offCtx) return;

    let currentIndex = 0;

    if (!videoRef.current) {
      const v = document.createElement('video');
      v.loop = videoSources.length <= 1;
      v.muted = true;
      v.setAttribute('muted', '');
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.autoplay = true;
      v.crossOrigin = 'anonymous';
      videoRef.current = v;
    }

    const video = videoRef.current;
    const loadSource = (idx: number) => {
      const srcUrl = videoSources[idx] ?? videoSources[0];
      const targetHref = new URL(srcUrl, window.location.href).href;
      if (video.src !== targetHref) {
        video.src = srcUrl;
        video.load();
      }
      video.play().catch(() => {
        // Autoplay may wait for visibility/gesture in some browsers
      });
    };

    const onEnded = () => {
      if (videoSources.length > 1) {
        currentIndex = (currentIndex + 1) % videoSources.length;
        loadSource(currentIndex);
      }
    };
    video.addEventListener('ended', onEnded);
    loadSource(0);

    let rafId = 0;
    const tiles: MosaicTile[] = [];
    const drawRect = { x: 0, y: 0, w: 0, h: 0 };
    let blockSize = 72;
    let isSmall = false;
    let lastX: number | null = null;
    let lastY: number | null = null;
    let rect = canvas.getBoundingClientRect();
    let isVisible = false;

    const resize = () => {
      if (!video.videoWidth || !video.videoHeight) return;
      isSmall = window.innerWidth < 800;
      blockSize = isSmall ? 40 : 72;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      offscreen.width = Math.max(1, Math.round(rect.width));
      offscreen.height = Math.max(1, Math.round(rect.height));

      const scale = Math.max(rect.width / video.videoWidth, rect.height / video.videoHeight);
      const nw = video.videoWidth * scale;
      const nh = video.videoHeight * scale;
      drawRect.x = (rect.width - nw) / 2;
      drawRect.y = (rect.height - nh) / 2;
      drawRect.w = nw;
      drawRect.h = nh;
    };

    video.addEventListener('loadedmetadata', resize);
    window.addEventListener('resize', resize);
    if (video.readyState >= 1) resize();

    const sampleColor = (px: number, py: number): string => {
      try {
        const cx = Math.max(0, Math.min(offscreen.width - 1, Math.floor(px)));
        const cy = Math.max(0, Math.min(offscreen.height - 1, Math.floor(py)));
        const data = offCtx.getImageData(cx, cy, 1, 1).data;
        return `rgb(${data[0]},${data[1]},${data[2]})`;
      } catch {
        return 'rgba(0,0,0,0)';
      }
    };

    const spawnBrush = (x: number, y: number, customRadius: number | null = null) => {
      const gx = Math.floor(x / blockSize) * blockSize;
      const gy = Math.floor(y / blockSize) * blockSize;
      const rad = customRadius !== null ? customRadius : isSmall ? 1 : 3;
      const now = Date.now();
      for (let ox = -rad; ox <= rad; ox++) {
        for (let oy = -rad; oy <= rad; oy++) {
          if (ox * ox + oy * oy > rad * rad) continue;
          if (Math.random() > 0.5) continue;
          const rx = gx + ox * blockSize;
          const ry = gy + oy * blockSize;
          tiles.push({
            x: rx,
            y: ry,
            color: sampleColor(rx, ry),
            time: now,
            life: isSmall ? 1000 : 1800,
          });
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (isSmall) return;
      const bounds = canvas.getBoundingClientRect();
      if (bounds.width === 0 || bounds.height === 0) return;
      const x = ((e.clientX - bounds.left) / bounds.width) * (rect.width || bounds.width);
      const y = ((e.clientY - bounds.top) / bounds.height) * (rect.height || bounds.height);
      if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
      }
      const steps = Math.max(1, Math.ceil(Math.hypot(x - lastX, y - lastY) / (blockSize / 2)));
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        spawnBrush(lastX + (x - lastX) * t, lastY + (y - lastY) * t);
      }
      spawnBrush(x, y);
      lastX = x;
      lastY = y;
    };

    const onMouseLeave = () => {
      lastX = null;
      lastY = null;
    };

    let lastScrollY = 0;
    const onScroll = () => {
      if (!isVisible) return;
      const y = window.scrollY;
      if (Math.abs(y - lastScrollY) < (isSmall ? 5 : 20)) return;
      if (!isSmall && Math.random() > 0.7) return;
      rect = canvas.getBoundingClientRect();
      const midY = window.innerHeight / 2 - rect.top;
      if (midY > -100 && midY < drawRect.h + 100) {
        lastScrollY = y;
        for (let i = 0; i < 2; i++) {
          spawnBrush(Math.random() * rect.width, midY, 1);
        }
      }
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, rect.width || canvas.width, rect.height || canvas.height);
      if (video.readyState >= 2) {
        if (offscreen.width === 0 || drawRect.w === 0) resize();
        offCtx.drawImage(
          video,
          0,
          0,
          video.videoWidth,
          video.videoHeight,
          drawRect.x,
          drawRect.y,
          drawRect.w,
          drawRect.h
        );
        ctx.drawImage(
          video,
          0,
          0,
          video.videoWidth,
          video.videoHeight,
          drawRect.x,
          drawRect.y,
          drawRect.w,
          drawRect.h
        );
      }

      const now = Date.now();
      for (let i = tiles.length - 1; i >= 0; i--) {
        const tile = tiles[i];
        const age = now - tile.time;
        if (age > tile.life) {
          tiles.splice(i, 1);
          continue;
        }
        const alpha = 1 - age / tile.life;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = tile.color;
        ctx.fillRect(tile.x, tile.y, blockSize, blockSize);
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          rect = canvas.getBoundingClientRect();
          resize();
          video.play().catch(() => {});
          cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(render);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      video.removeEventListener('loadedmetadata', resize);
      video.removeEventListener('ended', onEnded);
    };
  }, [videoSources]);

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-full cursor-crosshair"
      aria-label="Interactive Ibrahim hero showcase reel"
    />
  );
}

const HERO_VIDEO_URL =
  'https://res.cloudinary.com/koc0fyuc/video/upload/v1798369216/Character_transitioning_through___ae50630b_kerbjg.mp4';
const HERO_POSTER_URL =
  'https://res.cloudinary.com/koc0fyuc/image/upload/v1798369424/Creating_double_exposure_portrait_24d2ad7a_db0u9v.jpg';

export function OverviewVideoCanvas() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const insetRef = useRef(56);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      insetRef.current = w >= 1280 ? 56 : w >= 768 ? 32 : 0;
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const { scrollYProgress: expandProgress } = useScroll({
    target: wrapperRef,
    offset: ['start center', 'start start'],
  });
  const paddingPx = useTransform(expandProgress, (v) => insetRef.current * (1 - Math.min(v, 1)));

  const { scrollYProgress: parallaxProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });
  const yParallax = useTransform(parallaxProgress, [0, 1], ['8%', '-8%']);

  const primarySrc = '/ibrahim-avatar.mp4';
  const playlist = [primarySrc, HERO_VIDEO_URL];

  return (
    <div
      ref={wrapperRef}
      className="aspect-[9/16] w-full md:aspect-auto md:h-[150vh] relative"
    >
      <div className="app-sticky-screen overflow-hidden max-md:h-full max-md:min-h-0 bg-background">
        <motion.div
          style={{
            position: 'absolute',
            top: paddingPx,
            left: paddingPx,
            right: paddingPx,
            bottom: paddingPx,
            overflow: 'hidden',
          }}
        >
          <motion.div
            style={{
              y: isMobile ? 0 : yParallax,
              scale: isMobile ? 1 : 1.2,
              width: '100%',
              height: '100%',
              backgroundImage: `url(${HERO_POSTER_URL})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <InteractiveVideoCanvas key={primarySrc} videoSources={playlist} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
