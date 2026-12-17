import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './CompletionPulse.module.css';

/** Late ring = 100ms delay + 1360ms duration; clear once it has settled. */
const PULSE_LIFETIME_MS = 1500;

interface CompletionPulseProps {
  /** Increment to replay the completion shockwave. 0 = never fired. */
  pulseKey: number;
}

/**
 * Layer 6 transient FX — completion shockwave (flash, twin rings, core and
 * sweep). Each pulseKey increment mounts one fresh animation cycle and the
 * FX unmounts itself once the last ring finishes. Reduced motion renders
 * nothing; the live-region announcement still carries the feedback.
 */
export function CompletionPulse({ pulseKey }: CompletionPulseProps) {
  const reduceMotion = useReducedMotion();
  /* Seeding with the current key means a remount (e.g. Summon replaying the
     chassis entrance) never resurrects a pulse that already fired. */
  const [settledKey, setSettledKey] = useState(pulseKey);
  const active = pulseKey > 0 && !reduceMotion && settledKey !== pulseKey;

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => setSettledKey(pulseKey), PULSE_LIFETIME_MS);
    return () => window.clearTimeout(timer);
  }, [active, pulseKey]);

  if (!active) return null;

  return (
    <div key={pulseKey} className={styles.pulse}>
      <motion.span
        className={styles.pulseFlash}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.92, 0] }}
        transition={{ duration: 0.85, times: [0, 0.16, 1], ease: 'easeOut' }}
      />
      <motion.span
        className={styles.pulseRing}
        initial={{ scale: 0.34, opacity: 0 }}
        animate={{ scale: [0.34, 1.02, 1.6], opacity: [0.15, 0.95, 0] }}
        transition={{
          duration: 1.2,
          times: [0, 0.26, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
      />
      <motion.span
        className={`${styles.pulseRing} ${styles.pulseRingLate}`}
        initial={{ scale: 0.46, opacity: 0 }}
        animate={{ scale: [0.46, 1.08, 1.82], opacity: [0, 0.72, 0] }}
        transition={{
          duration: 1.36,
          delay: 0.1,
          times: [0, 0.24, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
      />
      <motion.span
        className={styles.pulseCore}
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: [0.3, 1.25, 1.9], opacity: [0, 0.95, 0] }}
        transition={{ duration: 0.95, times: [0, 0.2, 1], ease: 'easeOut' }}
      />
      <motion.span
        className={styles.pulseSweep}
        initial={{ y: '-130%', opacity: 0 }}
        animate={{ y: '750%', opacity: [0, 0.95, 0] }}
        transition={{
          duration: 1.05,
          times: [0, 0.28, 1],
          ease: [0.35, 0, 0.2, 1],
        }}
      />
    </div>
  );
}
