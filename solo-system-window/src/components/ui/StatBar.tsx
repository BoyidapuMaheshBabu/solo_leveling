import { motion, useReducedMotion } from 'framer-motion';
import styles from './StatBar.module.css';

export type StatBarTone = 'cyan' | 'blue';

interface StatBarProps {
  value: number;
  max: number;
  /** Accessible name, e.g. "HP 220 of 220". */
  label: string;
  tone?: StatBarTone;
  /** Fill animation delay in seconds. */
  delay?: number;
  className?: string;
}

/**
 * Capsule double-outline gauge: bright outer capsule, outlined inner track,
 * and a luminous fill line that sweeps in with scaleX.
 */
export function StatBar({
  value,
  max,
  label,
  tone = 'cyan',
  delay = 0.55,
  className,
}: StatBarProps) {
  const reduceMotion = useReducedMotion();
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;

  return (
    <div
      className={[styles.bar, styles[tone], className].filter(Boolean).join(' ')}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <span className={styles.outer} aria-hidden="true">
        <span className={styles.inner}>
          <motion.span
            className={styles.fill}
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: ratio }}
            transition={{
              duration: reduceMotion ? 0 : 1.05,
              delay: reduceMotion ? 0 : delay,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
          <span className={styles.gloss} />
        </span>
        <span className={styles.pip} />
      </span>
    </div>
  );
}
