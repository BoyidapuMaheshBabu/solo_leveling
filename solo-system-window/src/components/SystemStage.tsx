import { useEffect, type ReactNode } from 'react';
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from 'framer-motion';
import { VoidBackground } from './background/VoidBackground';
import styles from './SystemStage.module.css';

export interface StageParallax {
  /** Smoothed horizontal pointer position, -1 (left) .. 1 (right). */
  sx: MotionValue<number>;
  /** Smoothed vertical pointer position, -1 (top) .. 1 (bottom). */
  sy: MotionValue<number>;
}

interface SystemStageProps {
  children: (parallax: StageParallax) => ReactNode;
}

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/**
 * Layer 0 — the stage. Renders the fixed void background, converts the mouse
 * position into two spring-smoothed MotionValues and hands them to the rig.
 * Touch / reduced-motion keeps everything still.
 */
export function SystemStage({ children }: SystemStageProps) {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sx = useSpring(rawX, { stiffness: 74, damping: 20, mass: 0.65 });
  const sy = useSpring(rawY, { stiffness: 74, damping: 20, mass: 0.65 });

  useEffect(() => {
    if (reduceMotion) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    let frame = 0;
    let nextX = 0;
    let nextY = 0;

    const apply = () => {
      frame = 0;
      rawX.set(nextX);
      rawY.set(nextY);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      nextX = clamp((event.clientX / window.innerWidth) * 2 - 1);
      nextY = clamp((event.clientY / window.innerHeight) * 2 - 1);
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const reset = () => {
      nextX = 0;
      nextY = 0;
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      rawX.set(0);
      rawY.set(0);
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') reset();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', reset);
    document.documentElement.addEventListener('mouseleave', reset);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', reset);
      document.documentElement.removeEventListener('mouseleave', reset);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [rawX, rawY, reduceMotion]);

  return (
    <div className={styles.stage}>
      <VoidBackground />
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.rigWrap}>{children({ sx, sy })}</div>
    </div>
  );
}
