import type { ReactNode } from 'react';
import styles from './RailSegment.module.css';

export type RailSide = 'left' | 'right';

interface RailSegmentProps {
  /** SVG user-space geometry for the rail art (e.g. `0 0 28 640`). */
  viewBox: string;
  /** Which side of its parent the rail hugs. `left` mirrors the drawn SVG. */
  side: RailSide;
  /** Positioning / filter class owned by the consuming rail component. */
  className?: string;
  children: ReactNode;
}

/**
 * Shared parametric SVG rail surface used by both the outer chassis brackets
 * (absolute overlay inside `.rails`) and the panel-local notched rails
 * (positioned inside the panel shell). Keeps the non-uniform viewBox scaling
 * and the exact `scaleX(-1)` mirroring contract in one place. Rail art has no
 * SVG defs/ids; any future defs must generate ids with `useId()`.
 */
export function RailSegment({ viewBox, side, className, children }: RailSegmentProps) {
  return (
    <svg
      className={[styles.svg, side === 'left' ? styles.mirror : '', className]
        .filter(Boolean)
        .join(' ')}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}
