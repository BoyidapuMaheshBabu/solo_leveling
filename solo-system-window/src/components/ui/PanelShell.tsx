import type { ReactNode } from 'react';
import { HoloFrame } from './HoloFrame';
import { PanelRailPair } from './PanelRailPair';
import type { NotchedRailVariant } from './NotchedRail';
import styles from './PanelShell.module.css';

export type PanelVariant = 'status' | 'quest' | 'skills';

interface RailPair {
  left: NotchedRailVariant;
  right: NotchedRailVariant;
}

const RAILS: Record<PanelVariant, RailPair> = {
  status: { left: 'slim', right: 'heavy' },
  quest: { left: 'standard', right: 'standard' },
  skills: { left: 'standard', right: 'standard' },
};

interface PanelShellProps {
  variant: PanelVariant;
  labelledBy: string;
  /** Panel-specific body class (padding / min-height tuning). */
  bodyClassName?: string;
  /** Panel-local rail offsets, owned by the panel CSS module. */
  railLeftClassName?: string;
  railRightClassName?: string;
  children: ReactNode;
}

/**
 * Shared floating-panel chassis: clipped glass body, ambient glow, energy
 * wisps, holo frame, hover lift and the local notched rail pair. Panel CSS
 * modules own only their content and panel-local geometry offsets.
 */
export function PanelShell({
  variant,
  labelledBy,
  bodyClassName,
  railLeftClassName,
  railRightClassName,
  children,
}: PanelShellProps) {
  const rails = RAILS[variant];

  return (
    <section className={[styles.shell, styles[variant]].join(' ')} aria-labelledby={labelledBy}>
      <div className={styles.glow} aria-hidden="true" />

      {variant === 'quest' ? (
        <>
          <span className={`${styles.wisp} ${styles.wispQuestLeft}`} aria-hidden="true" />
          <span className={`${styles.wisp} ${styles.wispQuestRight}`} aria-hidden="true" />
        </>
      ) : (
        <span
          className={`${styles.wisp} ${variant === 'status' ? styles.wispStatus : styles.wispSkills}`}
          aria-hidden="true"
        />
      )}

      <div className={[styles.body, bodyClassName, 'holo-surface'].filter(Boolean).join(' ')}>
        {children}
      </div>

      <HoloFrame variant={variant} />
      <PanelRailPair
        left={{ variant: rails.left, className: railLeftClassName }}
        right={{ variant: rails.right, className: railRightClassName }}
      />
    </section>
  );
}
