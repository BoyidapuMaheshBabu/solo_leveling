import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import styles from './VoidBackground.module.css';

type Tone = 0 | 1 | 2;

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  twinkle: number;
  alpha: number;
  tone: Tone;
  halo: boolean;
}

const TAU = Math.PI * 2;

const MOTE_TONES = [
  { rgb: '108, 228, 255', fill: 'rgb(108, 228, 255)' },
  { rgb: '216, 247, 255', fill: 'rgb(216, 247, 255)' },
  { rgb: '74, 140, 255', fill: 'rgb(74, 140, 255)' },
] as const;

function pickTone(value: number): Tone {
  if (value < 0.52) return 0;
  if (value < 0.86) return 1;
  return 2;
}

/**
 * Layer 0 — fixed void field. A single CSS dot-grid, low-cost CSS aura
 * gradients and a small 2D canvas of drifting luminous motes (React Bits
 * style). No WebGL, no filters, paused when hidden or reduced-motion.
 *
 * Halo gradients are cached by (radius, tone) and painted through translate +
 * globalAlpha, so the animation loop allocates no gradients or color strings.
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
    let resizeFrame = 0;
    let last = 0;
    let elapsed = 0;
    let visible = true;

    /* One cached radial gradient per radius for each mote tone. */
    const haloGradients: [Map<number, CanvasGradient>, Map<number, CanvasGradient>, Map<number, CanvasGradient>] = [
      new Map(),
      new Map(),
      new Map(),
    ];

    const haloGradient = (radius: number, tone: Tone) => {
      const cache = haloGradients[tone];
      const cached = cache.get(radius);
      if (cached) return cached;

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      const { rgb } = MOTE_TONES[tone];
      gradient.addColorStop(0, `rgba(${rgb}, 0.34)`);
      gradient.addColorStop(0.45, `rgba(${rgb}, 0.12)`);
      gradient.addColorStop(1, `rgba(${rgb}, 0)`);
      cache.set(radius, gradient);
      return gradient;
    };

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
          tone: pickTone(seededRandom()),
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

        ctx.globalAlpha = alpha;

        if (mote.halo) {
          const radius = mote.r * 9;
          ctx.save();
          ctx.translate(mote.x, mote.y);
          ctx.fillStyle = haloGradient(radius, mote.tone);
          ctx.beginPath();
          ctx.arc(0, 0, radius, 0, TAU);
          ctx.fill();
          ctx.restore();
        }

        ctx.fillStyle = MOTE_TONES[mote.tone].fill;
        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.r, 0, TAU);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    /* Applies a coalesced resize: resize the backing store, rebuild motes and
       redraw immediately in static (reduced-motion) mode. */
    const applyResize = () => {
      resizeFrame = 0;
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      if (nextWidth === width && nextHeight === height) return;

      width = nextWidth;
      height = nextHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const cache of haloGradients) cache.clear();
      buildMotes();
      if (reduceMotion) draw(0, 0);
    };

    const onResize = () => {
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(applyResize);
    };

    const tick = (now: number) => {
      if (!visible) {
        frame = 0;
        return;
      }
      const delta = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      elapsed += delta;
      draw(elapsed, delta);
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      if (reduceMotion) {
        draw(0, 0);
        return;
      }
      last = performance.now();
      frame = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      visible = document.visibilityState === 'visible';
      if (visible) {
        start();
      } else {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    // Initial sizing stays synchronous so the first paint is never empty;
    // later resize events are coalesced into one rAF.
    applyResize();
    start();

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener('resize', onResize);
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
