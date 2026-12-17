import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './TopEmitterRail.module.css';

interface TopEmitterRailProps {
  /** Increment to fire a white-hot rail flare (quest complete / level-up pulse). */
  pulseKey?: number;
}

/**
 * Layer 1 — the wide top emitter chassis. A chamfered dark metal pod with an
 * inset recess, three parallel glowing rails, a segmented trace, vertical
 * seams, a central crest and a wide downward bloom spill.
 */
export function TopEmitterRail({ pulseKey = 0 }: TopEmitterRailProps) {
  const reduceMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const edgeId = `emitter-edge-${uid}`;

  return (
    <div className={styles.emitter} aria-hidden="true">
      <div className={styles.halo} />
      <div className={styles.bloom} />

      <div className={styles.housing}>
        <span className={styles.sheen} />
        <span className={styles.seam} style={{ left: '18%' }} />
        <span className={styles.seam} style={{ left: '32%' }} />
        <span className={styles.seam} style={{ left: '68%' }} />
        <span className={styles.seam} style={{ left: '82%' }} />

        <span className={`${styles.vent} ${styles.ventLeft}`} />
        <span className={`${styles.vent} ${styles.ventRight}`} />

        <span className={`${styles.rail} ${styles.railUpper}`} />
        <span className={`${styles.rail} ${styles.railCore}`} />
        <span className={`${styles.rail} ${styles.railLower}`} />
        <span className={`${styles.rail} ${styles.railTrace}`} />
      </div>

      <svg
        className={styles.chassisLine}
        viewBox="0 0 1400 54"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id={edgeId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--color-cyan-bright)" stopOpacity="0.3" />
            <stop offset="0.18" stopColor="var(--color-cyan-core)" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="var(--color-cyan-bright)" stopOpacity="0.65" />
            <stop offset="0.82" stopColor="var(--color-cyan-core)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--color-cyan-bright)" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <path d="M23 1H1377" stroke={`url(#${edgeId})`} strokeWidth="1.2" />
        <path d="M23 53H1377" stroke={`url(#${edgeId})`} strokeWidth="1.4" />
        <path d="M23 1 2 27 23 53" stroke="var(--color-cyan-soft)" strokeWidth="2.2" />
        <path d="M1377 1 1398 27 1377 53" stroke="var(--color-cyan-soft)" strokeWidth="2.2" />
        <path
          d="M46 9H78L86 17H118M46 45H82L90 37H126M1354 9H1322L1314 17H1282M1354 45H1318L1310 37H1274"
          stroke="rgba(var(--rgb-cyan-edge), 0.5)"
          strokeWidth="1.1"
        />
        <path
          d="M118 9H196M1204 45H1282M1282 9H1204M196 45H118"
          stroke="rgba(var(--rgb-cyan-edge), 0.28)"
          strokeWidth="1"
        />
        <circle cx="46" cy="9" r="1.6" fill="var(--color-cyan-core)" />
        <circle cx="46" cy="45" r="1.6" fill="var(--color-cyan-core)" />
        <circle cx="1354" cy="9" r="1.6" fill="var(--color-cyan-core)" />
        <circle cx="1354" cy="45" r="1.6" fill="var(--color-cyan-core)" />
      </svg>

      <svg className={styles.crest} viewBox="0 0 128 32" focusable="false">
        <path
          d="M16 2H112L126 16 112 30H16L2 16Z"
          fill="rgba(var(--rgb-surface-base), 0.97)"
          stroke="rgba(var(--rgb-cyan-bright), 0.78)"
          strokeWidth="1.2"
        />
        <path
          d="M24 8H104L114 16 104 24H24L14 16Z"
          fill="none"
          stroke="rgba(var(--rgb-cyan-bright), 0.34)"
          strokeWidth="1"
        />
        <path
          d="M50 16 58 9H70L78 16 70 23H58Z"
          fill="rgba(var(--rgb-cyan), 0.22)"
          stroke="var(--color-cyan-core)"
          strokeWidth="1.2"
        />
        <path d="M60 12 64 16 60 20 56 16Z" fill="var(--color-cyan-core)" />
        <path d="M34 16H46M82 16H94" stroke="var(--color-cyan-bright)" strokeWidth="1.5" />
        <circle cx="34" cy="16" r="1.6" fill="var(--color-cyan-bright)" />
        <circle cx="94" cy="16" r="1.6" fill="var(--color-cyan-bright)" />
        <path d="M112 8 118 8 122 12M16 24 10 24 6 20" fill="none" stroke="var(--color-cyan-bright)" strokeWidth="1.1" opacity="0.7" />
      </svg>

      {pulseKey > 0 && !reduceMotion && (
        <motion.span
          key={pulseKey}
          className={styles.flare}
          initial={{ opacity: 0, scaleX: 0.55 }}
          animate={{ opacity: [0, 1, 0], scaleX: [0.55, 1.02, 1.08] }}
          transition={{ duration: 1.15, times: [0, 0.16, 1], ease: 'easeOut' }}
        />
      )}
    </div>
  );
}
