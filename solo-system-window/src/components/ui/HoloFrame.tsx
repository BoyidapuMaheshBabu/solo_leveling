import { useId } from 'react';
import styles from './HoloFrame.module.css';

export type HoloFrameVariant = 'status' | 'quest' | 'skills';

interface HoloFrameProps {
  variant: HoloFrameVariant;
}

interface FrameGeometry {
  outline: string;
  inner: string;
  corners: string[];
  ticks: string[];
}

const GEOMETRY: Record<HoloFrameVariant, FrameGeometry> = {
  status: {
    outline: 'M3 0.8H97L99.2 3V96L96.2 99.2H3.8L0.8 96V3Z',
    inner: 'M4.8 2.7H95.2L97.3 4.8V94.2L94.5 97.3H5.5L2.7 94.2V4.8Z',
    corners: [
      'M0.8 10V3L3 0.8H10',
      'M90 0.8H97L99.2 3V10',
      'M0.8 90V96L3.8 99.2H10',
      'M90 99.2H96.2L99.2 96V90',
    ],
    ticks: ['M10 0.8h5', 'M85 0.8h5', 'M10 99.2h5', 'M85 99.2h5'],
  },
  quest: {
    outline: 'M2.8 0.8H97.2L99.2 2.8V96.8L96.8 99.2H3.2L0.8 96.8V2.8Z',
    inner: 'M4.6 2.7H95.4L97.3 4.6V95.2L95.1 97.3H4.9L2.7 95.2V4.6Z',
    corners: [
      'M0.8 10V2.8L2.8 0.8H10',
      'M90 0.8H97.2L99.2 2.8V10',
      'M0.8 90V96.8L3.2 99.2H10',
      'M90 99.2H96.8L99.2 96.8V90',
    ],
    ticks: ['M12 0.8h6', 'M82 0.8h6', 'M12 99.2h6', 'M82 99.2h6', 'M0.8 32v6', 'M99.2 62v6'],
  },
  skills: {
    outline: 'M3.4 0.8H96.6L99.2 3.4V96.6L96.6 99.2H3.4L0.8 96.6V3.4Z',
    inner: 'M5.2 2.8H94.8L97.2 5.2V94.8L94.8 97.2H5.2L2.8 94.8V5.2Z',
    corners: [
      'M0.8 10V3.4L3.4 0.8H10',
      'M90 0.8H96.6L99.2 3.4V10',
      'M0.8 90V96.6L3.4 99.2H10',
      'M90 99.2H96.6L99.2 96.6V90',
    ],
    ticks: ['M11 0.8h5', 'M84 0.8h5', 'M11 99.2h5', 'M84 99.2h5'],
  },
};

/**
 * Tapered, notched glass outline with inner hairline, corner brackets and
 * registration ticks. Non-scaling strokes keep it crisp at any panel size.
 */
export function HoloFrame({ variant }: HoloFrameProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const gradientId = `holo-edge-${uid}`;
  const geometry = GEOMETRY[variant];

  return (
    <svg
      className={[styles.frame, styles[variant]].join(' ')}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-cyan-core)" stopOpacity="0.95" />
          <stop offset="0.28" stopColor="var(--color-cyan-bright)" stopOpacity="0.7" />
          <stop offset="0.62" stopColor="var(--color-cyan)" stopOpacity="0.42" />
          <stop offset="0.86" stopColor="var(--color-cyan-bright)" stopOpacity="0.68" />
          <stop offset="1" stopColor="var(--color-cyan-core)" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <path
        className={styles.outline}
        d={geometry.outline}
        stroke={`url(#${gradientId})`}
        vectorEffect="non-scaling-stroke"
      />
      <path
        className={styles.inner}
        d={geometry.inner}
        vectorEffect="non-scaling-stroke"
      />

      {geometry.corners.map((d) => (
        <path
          key={d}
          className={styles.corner}
          d={d}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {geometry.ticks.map((d) => (
        <path
          key={d}
          className={styles.tick}
          d={d}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
