import { RefObject, useEffect, useRef } from 'react';
import playStickerImg from '../assets/images/play_sticker_ibrahim.png';

interface PeelStickerProps {
  heroRef: RefObject<HTMLElement | null>;
}

/**
 * Exact quang.studio Hero Sticker physics + Retina <canvas> scroll-peel engine:
 *
 * 1) Cursor-following physics (replicated directly from quang.studio):
 *    - Tracks window mousemove + scroll relative to the hero section bounds.
 *    - Smooth position lerp (0.10) clamped inside hero section bounds.
 *    - Velocity smoothing (0.14) driving 3D perspective(280px) rotateX/rotateY (±56deg)
 *      and directional squash-and-stretch (scaleX / scaleY up to +20%).
 *    - Offset anchor: translate(calc(-50% + 24px), calc(-50% - 24px)).
 *
 * 2) Scroll-driven peel-off:
 *    - At scrollY === 0: 100% full, unpeeled circular sticker.
 *    - As user scrolls down: peels cleanly diagonally from bottom-right to top-left
 *      with matte white vinyl underside and zero residual silhouette underneath.
 */
export function PeelSticker({ heroRef }: PeelStickerProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!outer || !inner || !canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = playStickerImg;

    const stickerCanvas = document.createElement('canvas');
    const stickerCtx = stickerCanvas.getContext('2d');

    const backCanvas = document.createElement('canvas');
    const backCtx = backCanvas.getContext('2d');

    let ready = false;
    let rafId = 0;
    let isHeroVisible = true;

    const STICKER_FRACTION = 0.84;

    const rebuildTextures = (stickerPx: number) => {
      if (!ready || !stickerCtx || !backCtx) return;

      stickerCanvas.width = stickerPx;
      stickerCanvas.height = stickerPx;
      stickerCtx.clearRect(0, 0, stickerPx, stickerPx);
      stickerCtx.save();
      stickerCtx.beginPath();
      stickerCtx.arc(stickerPx / 2, stickerPx / 2, stickerPx / 2, 0, Math.PI * 2);
      stickerCtx.closePath();
      stickerCtx.clip();

      const iw = img.naturalWidth || 1;
      const ih = img.naturalHeight || 1;
      const scale = Math.max(stickerPx / iw, stickerPx / ih) * 1.075;
      const dw = iw * scale;
      const dh = ih * scale;
      stickerCtx.drawImage(img, (stickerPx - dw) / 2, (stickerPx - dh) / 2, dw, dh);
      stickerCtx.restore();

      backCanvas.width = stickerPx;
      backCanvas.height = stickerPx;
      backCtx.clearRect(0, 0, stickerPx, stickerPx);
      backCtx.save();
      backCtx.beginPath();
      backCtx.arc(stickerPx / 2, stickerPx / 2, stickerPx / 2, 0, Math.PI * 2);
      backCtx.closePath();
      backCtx.clip();

      backCtx.fillStyle = '#fcfcfa';
      backCtx.fillRect(0, 0, stickerPx, stickerPx);

      const sheen = backCtx.createLinearGradient(0, 0, stickerPx, stickerPx);
      sheen.addColorStop(0, 'rgba(255,255,255,0.8)');
      sheen.addColorStop(0.55, 'rgba(235,235,230,0.28)');
      sheen.addColorStop(1, 'rgba(215,215,210,0.4)');
      backCtx.fillStyle = sheen;
      backCtx.fillRect(0, 0, stickerPx, stickerPx);

      backCtx.globalAlpha = 0.06;
      backCtx.drawImage(stickerCanvas, 0, 0);
      backCtx.restore();
    };

    const resize = () => {
      const rect = inner.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const fallbackPx = Math.max(144, Math.min(224, window.innerWidth * 0.15));
      const w = Math.max(120, Math.round((rect.width || fallbackPx) * dpr));
      const h = Math.max(120, Math.round((rect.height || fallbackPx) * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const stickerPx = Math.round(Math.min(w, h) * STICKER_FRACTION);
      rebuildTextures(stickerPx);
    };

    img.onload = () => {
      ready = true;
      resize();
    };

    // --- Exact quang.studio cursor tracking inside the Hero section ---
    const initialHeroRect = hero.getBoundingClientRect();
    // Initial resting position right beside the IBRAHIM line on the lower-left/center
    let targetX = initialHeroRect.width * 0.42;
    let targetY = initialHeroRect.height * 0.72;
    let posX = targetX;
    let posY = targetY;
    let prevTargetX = targetX;
    let prevTargetY = targetY;
    let vx = 0;
    let vy = 0;
    const pointerClient = { x: 0, y: 0 };

    const updateTargetFromClient = (clientX: number, clientY: number) => {
      const r = hero.getBoundingClientRect();
      targetX = Math.max(0, Math.min(r.width, clientX - r.left));
      targetY = Math.max(0, Math.min(r.height, clientY - r.top));
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerClient.x = e.clientX;
      pointerClient.y = e.clientY;
      updateTargetFromClient(e.clientX, e.clientY);
    };

    const onScroll = () => {
      if (pointerClient.x !== 0 || pointerClient.y !== 0) {
        updateTargetFromClient(pointerClient.x, pointerClient.y);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    observer.observe(hero);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    resize();

    const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

    const drawPeelCanvas = (peel: number) => {
      if (!ready) return;
      if (stickerCanvas.width === 0 || canvas.width === 0) resize();
      const w = canvas.width;
      const h = canvas.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const size = Math.min(w, h) * STICKER_FRACTION;
      const radius = size / 2;
      const left = cx - radius;
      const top = cy - radius;

      if (peel <= 0.002) {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.14)';
        ctx.shadowBlur = 14 * dpr;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 6 * dpr;
        ctx.drawImage(stickerCanvas, left, top, size, size);
        ctx.restore();
        return;
      }

      const angle = Math.PI * 0.25;
      const nx = Math.cos(angle);
      const ny = Math.sin(angle);
      const tx = -ny;
      const ty = nx;

      const dMax = radius * 1.01;
      const foldDist = dMax * (1 - 2 * peel);
      const fx = cx + nx * foldDist;
      const fy = cy + ny * foldDist;

      const span = size * 3;
      const makeHalfPlane = (sign: number) => {
        ctx.beginPath();
        ctx.moveTo(fx - tx * span, fy - ty * span);
        ctx.lineTo(fx + tx * span, fy + ty * span);
        ctx.lineTo(fx + tx * span + nx * sign * span, fy + ty * span + ny * sign * span);
        ctx.lineTo(fx - tx * span + nx * sign * span, fy - ty * span + ny * sign * span);
        ctx.closePath();
      };

      if (peel < 0.995) {
        ctx.save();
        makeHalfPlane(-1);
        ctx.clip();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(stickerCanvas, left, top, size, size);

        const creaseDepth = Math.min(radius * 0.45, size * (0.06 + peel * 0.14));
        const shadowGrad = ctx.createLinearGradient(
          fx,
          fy,
          fx - nx * creaseDepth,
          fy - ny * creaseDepth
        );
        shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.28)');
        shadowGrad.addColorStop(0.3, 'rgba(0, 0, 0, 0.10)');
        shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (peel > 0.005 && peel < 0.995) {
        ctx.save();
        makeHalfPlane(-1);
        ctx.clip();

        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(angle);
        ctx.scale(-1, 1);
        ctx.rotate(-angle);
        ctx.translate(-fx, -fy);

        makeHalfPlane(1);
        ctx.clip();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.clip();

        ctx.drawImage(backCanvas, left, top, size, size);

        const curlWidth = Math.max(radius * 0.16, size * (0.18 + Math.sin(peel * Math.PI) * 0.16));
        const curlGrad = ctx.createLinearGradient(
          fx,
          fy,
          fx - nx * curlWidth,
          fy - ny * curlWidth
        );
        curlGrad.addColorStop(0, 'rgba(0, 0, 0, 0.16)');
        curlGrad.addColorStop(0.22, 'rgba(255, 255, 255, 0.45)');
        curlGrad.addColorStop(0.58, 'rgba(255, 255, 255, 0.08)');
        curlGrad.addColorStop(1, 'rgba(0, 0, 0, 0.06)');
        ctx.fillStyle = curlGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.beginPath();
        ctx.moveTo(fx - tx * radius, fy - ty * radius);
        ctx.lineTo(fx + tx * radius, fy + ty * radius);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = Math.max(1, 1.5 * dpr);
        ctx.stroke();
        ctx.restore();

        ctx.restore();
      }
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);

      // Exact quang.studio velocity-driven tilt + squash-and-stretch physics
      vx += (targetX - prevTargetX - vx) * 0.14;
      vy += (targetY - prevTargetY - vy) * 0.14;
      prevTargetX = targetX;
      prevTargetY = targetY;

      const rotX = clamp(-(2 * vy), -56, 56);
      const rotY = clamp(2 * vx, -56, 56);

      posX += (targetX - posX) * 0.1;
      posY += (targetY - posY) * 0.1;

      const heroW = hero.offsetWidth || 9999;
      const heroH = hero.offsetHeight || 9999;
      const stickerW = inner.offsetWidth || 0;
      const stickerH = inner.offsetHeight || 0;

      posX = Math.max(stickerW / 2, Math.min(heroW - stickerW / 2, posX));
      posY = Math.max(stickerH / 2, Math.min(heroH - stickerH / 2, posY));

      const speed = Math.sqrt(vx * vx + vy * vy);
      const stretch = Math.min(0.01 * speed, 0.2);
      const dirX = speed > 0 ? vx / speed : 0;
      const dirY = speed > 0 ? vy / speed : 0;
      const scaleX = 1 + Math.abs(dirX) * stretch - Math.abs(dirY) * stretch * 0.4;
      const scaleY = 1 + Math.abs(dirY) * stretch - Math.abs(dirX) * stretch * 0.4;

      if (isHeroVisible) {
        outer.style.transform = `translate(${posX}px, ${posY}px)`;
        inner.style.transform = `translate(calc(-50% + 24px), calc(-50% - 24px)) perspective(280px) rotateX(${rotX.toFixed(
          2
        )}deg) rotateY(${rotY.toFixed(2)}deg) scaleX(${scaleX.toFixed(3)}) scaleY(${scaleY.toFixed(
          3
        )})`;

        const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
        const peel = Math.max(0, Math.min(1, scrollY / 420));
        drawPeelCanvas(peel);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
    };
  }, [heroRef]);

  return (
    <div
      ref={outerRef}
      className="pointer-events-none absolute z-20 block"
      style={{ top: 0, left: 0, transform: 'translate(0px, 0px)' }}
      aria-label="Ibrahim — It's time to play peel-off sticker"
    >
      <div
        ref={innerRef}
        style={{
          width: 'clamp(136px, 16vw, 224px)',
          height: 'clamp(136px, 16vw, 224px)',
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
        }}
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>
    </div>
  );
}
