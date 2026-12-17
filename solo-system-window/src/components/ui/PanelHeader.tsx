import type { ReactNode } from 'react';
import styles from './PanelHeader.module.css';

export type PanelHeaderVariant = 'status' | 'skills' | 'quest';

interface TrapezoidGeometry {
  outline: string;
  outerStroke: string;
  outerWidth: string;
  inner: string;
  innerStroke: string;
  ticks?: string;
}

const TRAPEZOID: Record<'status' | 'skills', TrapezoidGeometry> = {
  status: {
    outline: 'M0.8 1H99.2L95.6 99H4.4Z',
    outerStroke: 'rgba(var(--rgb-cyan-line), 0.72)',
    outerWidth: '1.3',
    inner: 'M4 6H96L93.3 93H6.7Z',
    innerStroke: 'rgba(var(--rgb-cyan-bright), 0.34)',
    ticks: 'M6 99h8M86 99h8',
  },
  skills: {
    outline: 'M0.8 1H99.2L95.8 99H4.2Z',
    outerStroke: 'rgba(var(--rgb-cyan-line), 0.68)',
    outerWidth: '1.25',
    inner: 'M4.2 6H95.8L93.2 93H6.8Z',
    innerStroke: 'rgba(var(--rgb-cyan-bright), 0.32)',
  },
};

interface PanelTitleProps {
  variant: PanelHeaderVariant;
  titleId: string;
  title: string;
}

/**
 * Shared title box. `status` and `skills` keep the clipped trapezoid with its
 * inline SVG frame (and STATUS keeps its bottom registration ticks); `quest`
 * keeps the CSS-only bracketed box with corner accents.
 */
export function PanelTitle({ variant, titleId, title }: PanelTitleProps) {
  const geometry = variant === 'quest' ? null : TRAPEZOID[variant];

  return (
    <div className={styles.titleBox}>
      {geometry ? (
        <svg
          className={styles.titleFrame}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d={geometry.outline}
            stroke={geometry.outerStroke}
            strokeWidth={geometry.outerWidth}
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={geometry.inner}
            stroke={geometry.innerStroke}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {geometry.ticks ? (
            <path
              d={geometry.ticks}
              stroke="rgba(var(--rgb-cyan-core), 0.85)"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
          ) : null}
        </svg>
      ) : null}
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
    </div>
  );
}

interface PanelHeaderProps {
  variant: PanelHeaderVariant;
  titleId: string;
  title: string;
  /** Decorative leading glyph, used by the quest header. */
  icon?: ReactNode;
}

/** Shared panel title header with a variant-specific frame contract. */
export function PanelHeader({ variant, titleId, title, icon }: PanelHeaderProps) {
  return (
    <header className={[styles.header, styles[variant]].join(' ')}>
      {variant === 'quest' && icon ? (
        <span className={styles.alertIcon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <PanelTitle variant={variant} titleId={titleId} title={title} />
    </header>
  );
}
