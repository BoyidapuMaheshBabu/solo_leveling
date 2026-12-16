import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import styles from './VoidBackground.module.css';

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  twinkle: number;
  alpha: number;
  tone: number;
  halo: boolean;
}

const TAU = Math.PI * 2;

/**
 * Layer 0 — fixed void field. A single CSS dot-grid, low-cost CSS aura
 * gradients and a small 2D canvas of drifting luminous motes (React Bits
 * style). No WebGL, no filters, paused when hidden or reduced-motion.
 */
export function VoidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let motes: Mote[] = [];
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let visible = true;

    const seededRandom = (() => {
      let seed = 0x9e3779b9;
      return () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
    })();

    const buildMotes = () => {
      const count = Math.round(Math.min(82, Math.max(34, (width * height) / 17000)));
      const next: Mote[] = [];
      for (let i = 0; i < count; i += 1) {
        const halo = i % 7 === 0;
        next.push({
          x: seededRandom() * width,
          y: seededRandom() * height,
          r: halo ? 1.5 + seededRandom() * 1.1 : 0.6 + seededRandom() * 1.25,
          vx: (seededRandom() - 0.5) * 0.1,
          vy: -(0.05 + seededRandom() * 0.22),
          phase: seededRandom() * TAU,
          twinkle: 0.3 + seededRandom() * 1.15,
          alpha: halo ? 0.55 + seededRandom() * 0.25 : 0.22 + seededRandom() * 0.45,
          tone: seededRandom(),
          halo,
        });
      }
      motes = next;
    };

    const draw = (time: number, delta: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const mote of motes) {
        if (!reduceMotion) {
          mote.x += mote.vx * delta * 12;
          mote.y += mote.vy * delta * 12;

          if (mote.y < -18) {
            mote.y = height + 18;
            mote.x = seededRandom() * width;
          }
          if (mote.x < -24) mote.x = width + 24;
          if (mote.x > width + 24) mote.x = -24;
        }

        const pulse = 0.62 + 0.38 * Math.sin(time * mote.twinkle + mote.phase);
        const alpha = mote.alpha * pulse;
        const rgb =
          mote.tone < 0.52 ? '108, 228, 255' : mote.tone < 0.86 ? '216, 247, 255' : '74, 140, 255';

        if (mote.halo) {
          const halo = ctx.createRadialGradient(mote.x, mote.y, 0, mote.x, mote.y, mote.r * 9);
          halo.addColorStop(0, `rgba(${rgb}, ${alpha * 0.34})`);
          halo.addColorStop(0.45, `rgba(${rgb}, ${alpha * 0.12})`);
          halo.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(mote.x, mote.y, mote.r * 9, 0, TAU);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.r, 0, TAU);
        ctx.fill();
      }
    };

    const resize = () => {
      const previousWidth = width || window.innerWidth;
      const previousHeight = height || window.innerHeight;
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMotes();
      if (previousWidth !== width || previousHeight !== height) {
        draw(elapsed, 0);
      }
    };

    const tick = (now: number) => {
      if (!visible) return;
      const delta = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      elapsed += delta;
      draw(elapsed, delta);
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      if (reduceMotion) {
        draw(0, 0);
        return;
      }
      last = performance.now();
      frame = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      visible = document.visibilityState === 'visible';
      if (visible) start();
      else window.cancelAnimationFrame(frame);
    };

    resize();
    start();

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduceMotion]);

  return (
    <div className={styles.void} aria-hidden="true">
      <div className={styles.aura} />
      <div className={styles.beams} />
      <div className={styles.grid} />
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.vignette} />
    </div>
  );
}
