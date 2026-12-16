import { useId } from 'react';
import styles from './BottomAnchorBezel.module.css';

/**
 * Layer 1 — the bottom anchor. A stepped metal keel with a wide shoulder
 * plate, angular cutouts, vent arrays, parallel frame lines, a white-hot
 * centre slit and a CSS underglow rather than a plain border.
 */
export function BottomAnchorBezel() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const metal = `bezel-metal-${uid}`;
  const metalLow = `bezel-metal-low-${uid}`;
  const edge = `bezel-edge-${uid}`;
  const core = `bezel-core-${uid}`;

  return (
    <div className={styles.bezel} aria-hidden="true">
      <div className={styles.underglow} />
      <div className={styles.sideGlowLeft} />
      <div className={styles.sideGlowRight} />

      <svg
        className={styles.art}
        viewBox="0 0 1400 76"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id={metal} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a5274" />
            <stop offset="0.16" stopColor="#12304d" />
            <stop offset="0.5" stopColor="#081829" />
            <stop offset="0.82" stopColor="#040c17" />
            <stop offset="1" stopColor="#0f2c46" />
          </linearGradient>
          <linearGradient id={metalLow} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d4264" />
            <stop offset="0.3" stopColor="#0c2239" />
            <stop offset="0.76" stopColor="#06111f" />
            <stop offset="1" stopColor="#0b2239" />
          </linearGradient>
          <linearGradient id={edge} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#33c8ff" stopOpacity="0.08" />
            <stop offset="0.16" stopColor="#6ce4ff" stopOpacity="0.86" />
            <stop offset="0.5" stopColor="#d8f7ff" stopOpacity="1" />
            <stop offset="0.84" stopColor="#6ce4ff" stopOpacity="0.86" />
            <stop offset="1" stopColor="#33c8ff" stopOpacity="0.08" />
          </linearGradient>
          <radialGradient id={core} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#d8f7ff" stopOpacity="0.92" />
            <stop offset="0.5" stopColor="#33c8ff" stopOpacity="0.56" />
            <stop offset="1" stopColor="#33c8ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* core halo beneath the hot slit */}
        <ellipse cx="700" cy="63" rx="310" ry="12" fill={`url(#${core})`} opacity="0.82" />

        {/* shoulder plate — the widest tier */}
        <path
          className={styles.plate}
          d="M16 6H1384L1398 18 1382 36H1288L1264 46H136L112 36H18L2 18Z"
          fill={`url(#${metal})`}
        />
        <path
          className={styles.rim}
          d="M28 7.6H1372"
          stroke={`url(#${edge})`}
          strokeWidth="1.1"
          opacity="0.72"
        />
        <path
          className={styles.rim}
          d="M38 16.5H1362"
          stroke="rgba(108, 228, 255, 0.22)"
          strokeWidth="1"
        />
        <path
          className={styles.rim}
          d="M20 18 36 33H103M1380 18 1364 33H1297"
          stroke="rgba(108, 228, 255, 0.58)"
          strokeWidth="1.2"
        />

        {/* angular cutouts + vents (mirrored) */}
        <g>
          <path d="M62 12H128L137 19 128 26H84L72 21Z" fill="#02060d" stroke="rgba(108, 228, 255, 0.32)" strokeWidth="1" />
          <path d="M168 12H230L247 23H188L176 18Z" fill="#02060d" stroke="rgba(108, 228, 255, 0.26)" strokeWidth="1" />
          <g fill="rgba(108, 228, 255, 0.5)">
            <rect x="276" y="12" width="5" height="12" rx="1" />
            <rect x="286" y="12" width="5" height="12" rx="1" />
            <rect x="296" y="12" width="5" height="12" rx="1" />
            <rect x="306" y="12" width="5" height="12" rx="1" />
            <rect x="316" y="12" width="5" height="12" rx="1" />
            <rect x="326" y="12" width="5" height="12" rx="1" />
            <rect x="348" y="12" width="18" height="12" rx="1" fill="rgba(108, 228, 255, 0.28)" />
          </g>
          <path d="M72 21H128M190 18H246" stroke="rgba(216, 247, 255, 0.36)" strokeWidth="1" />
          <circle cx="152" cy="16" r="1.8" fill="rgba(216, 247, 255, 0.82)" />
          <circle cx="378" cy="16" r="1.8" fill="rgba(216, 247, 255, 0.82)" />
        </g>
        <g transform="translate(1400 0) scale(-1 1)">
          <path d="M62 12H128L137 19 128 26H84L72 21Z" fill="#02060d" stroke="rgba(108, 228, 255, 0.32)" strokeWidth="1" />
          <path d="M168 12H230L247 23H188L176 18Z" fill="#02060d" stroke="rgba(108, 228, 255, 0.26)" strokeWidth="1" />
          <g fill="rgba(108, 228, 255, 0.5)">
            <rect x="276" y="12" width="5" height="12" rx="1" />
            <rect x="286" y="12" width="5" height="12" rx="1" />
            <rect x="296" y="12" width="5" height="12" rx="1" />
            <rect x="306" y="12" width="5" height="12" rx="1" />
            <rect x="316" y="12" width="5" height="12" rx="1" />
            <rect x="326" y="12" width="5" height="12" rx="1" />
            <rect x="348" y="12" width="18" height="12" rx="1" fill="rgba(108, 228, 255, 0.28)" />
          </g>
          <path d="M72 21H128M190 18H246" stroke="rgba(216, 247, 255, 0.36)" strokeWidth="1" />
          <circle cx="152" cy="16" r="1.8" fill="rgba(216, 247, 255, 0.82)" />
          <circle cx="378" cy="16" r="1.8" fill="rgba(216, 247, 255, 0.82)" />
        </g>

        {/* stepped middle tier */}
        <path
          className={styles.plate}
          d="M112 39H1288L1312 49H1362L1376 43 1362 57H1250L1230 60H170L150 57H38L24 43 38 49H88Z"
          fill={`url(#${metalLow})`}
        />
        <path
          className={styles.rim}
          d="M142 45H1258"
          stroke={`url(#${edge})`}
          strokeWidth="1.2"
          opacity="0.68"
        />
        <path
          className={styles.rim}
          d="M170 55.5H352M1048 55.5H1230"
          stroke="rgba(108, 228, 255, 0.56)"
          strokeWidth="1.1"
        />
        <path
          className={styles.rim}
          d="M126 40.5H240M1160 40.5H1274"
          stroke="rgba(216, 247, 255, 0.42)"
          strokeWidth="1"
        />

        {/* bottom keel */}
        <path
          className={styles.plate}
          d="M356 55H1044L1060 62 1044 68H1010L994 75H406L390 68H356L340 62Z"
          fill={`url(#${metalLow})`}
        />
        <path
          className={styles.rim}
          d="M362 56.5H1038"
          stroke={`url(#${edge})`}
          strokeWidth="1.3"
          opacity="0.8"
        />
        <path
          className={styles.rim}
          d="M406 73.9H994"
          stroke="rgba(108, 228, 255, 0.38)"
          strokeWidth="1"
        />

        {/* hot centre slit + flanking strokes */}
        <rect x="472" y="59" width="456" height="6" rx="3" fill="rgba(51, 200, 255, 0.22)" />
        <rect x="506" y="60.7" width="388" height="2.6" rx="1.3" fill="#e8fbff" />
        <path d="M420 62H492M908 62H980" stroke="#6ce4ff" strokeWidth="1.4" opacity="0.8" />
        <path d="M454 62 462 58 470 62 462 66Z M930 62 938 58 946 62 938 66Z" fill="rgba(216, 247, 255, 0.7)" />
        <path
          d="M352 62H374M1026 62H1048"
          stroke="rgba(108, 228, 255, 0.65)"
          strokeWidth="1.4"
        />
        <path
          d="M280 62H316M1084 62H1120"
          stroke="rgba(108, 228, 255, 0.32)"
          strokeWidth="1.2"
        />
        <circle cx="330" cy="62" r="2" fill="#d8f7ff" />
        <circle cx="1070" cy="62" r="2" fill="#d8f7ff" />
      </svg>
    </div>
  );
}
