import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './SummonFlare.module.css';

/** 1150ms flare animation + settle margin before removing the node. */
const FLARE_LIFETIME_MS = 1200;

interface SummonFlareProps {
  /** Increment to fire the white-hot rail flare (quest complete / level-up pulse). */
  pulseKey?: number;
}

/**
 * Transient white-hot flare that runs along the emitter rail. Mounted for one
 * animation cycle per pulseKey increment and removed from the DOM afterwards,
 * so no idle FX nodes linger. Reduced motion renders nothing.
 */
export function SummonFlare({ pulseKey = 0 }: SummonFlareProps) {
  const reduceMotion = useReducedMotion();
  const [settledKey, setSettledKey] = useState(pulseKey);

  const active = pulseKey > 0 && !reduceMotion && settledKey !== pulseKey;

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => setSettledKey(pulseKey), FLARE_LIFETIME_MS);
    return () => window.clearTimeout(timer);
  }, [active, pulseKey]);

  if (!active) return null;

  return (
    <motion.span
      key={pulseKey}
      className={styles.flare}
      initial={{ opacity: 0, scaleX: 0.55 }}
      animate={{ opacity: [0, 1, 0], scaleX: [0.55, 1.02, 1.08] }}
      transition={{ duration: 1.15, times: [0, 0.16, 1], ease: 'easeOut' }}
    />
  );
}
