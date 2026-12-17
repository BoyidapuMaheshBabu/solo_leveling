import { PanelHeader } from '../ui/PanelHeader';
import { PanelShell } from '../ui/PanelShell';
import { StatBar } from '../ui/StatBar';
import {
  BootIcon,
  FatigueIcon,
  FlaskIcon,
  HealthIcon,
  HeartIcon,
  StrengthIcon,
} from '../ui/Icons';
import styles from './StatusPanel.module.css';

/**
 * Layer 3 — the core HUD window. The status slab carries the boxed header,
 * glowing level numeral, job/title, capsule HP/MP gauges, fatigue rune and
 * the raised attribute container. A heavy notched column runs down its right.
 */
export function StatusPanel() {
  return (
    <PanelShell
      variant="status"
      labelledBy="status-title"
      bodyClassName={styles.body}
      railLeftClassName={styles.railLeft}
      railRightClassName={styles.railRight}
    >
      <PanelHeader variant="status" titleId="status-title" title="STATUS" />

      <div className={styles.hero}>
        <p className={styles.level} aria-label="Level 2">
          <span className={styles.levelNum} aria-hidden="true">
            2
          </span>
          <span className={styles.levelLabel} aria-hidden="true">
            LEVEL
          </span>
        </p>

        <dl className={styles.meta}>
          <div className={styles.metaRow}>
            <dt>JOB:</dt>
            <dd>None</dd>
          </div>
          <div className={styles.metaRow}>
            <dt>TITLE:</dt>
            <dd>None</dd>
          </div>
        </dl>
      </div>

      <div className={`${styles.inset} ${styles.vitals}`}>
        <div className={styles.vital}>
          <div className={styles.vitalGlyph}>
            <HealthIcon />
            <span>HP</span>
          </div>
          <div className={styles.vitalGauge}>
            <StatBar value={220} max={220} label="HP: 220 of 220" delay={0.68} />
            <span className={styles.reading}>
              <strong>220</strong>
              <span>/220</span>
            </span>
          </div>
        </div>

        <div className={styles.vital}>
          <div className={styles.vitalGlyph}>
            <FlaskIcon />
            <span>MP</span>
          </div>
          <div className={styles.vitalGauge}>
            <StatBar value={22} max={22} label="MP: 22 of 22" tone="blue" delay={0.8} />
            <span className={styles.reading}>
              <strong>22</strong>
              <span>/22</span>
            </span>
          </div>
        </div>

        <div className={styles.fatigue}>
          <FatigueIcon />
          <span className={styles.fatigueText}>
            FATIGUE: <strong>3</strong>
          </span>
        </div>
      </div>

      <div className={`${styles.inset} ${styles.attributes}`}>
        <div className={styles.attrCol}>
          <div className={styles.attrRow}>
            <span className={styles.attrIcon}>
              <StrengthIcon />
            </span>
            <span className={styles.attrLabel}>STR:</span>
            <span className={styles.attrValue}>32</span>
          </div>
          <div className={styles.attrRow}>
            <span className={styles.attrIcon}>
              <BootIcon />
            </span>
            <span className={styles.attrLabel}>AGI:</span>
            <span className={styles.attrValue}>11</span>
          </div>
        </div>

        <div className={styles.attrSide}>
          <svg
            className={styles.attrOrnament}
            viewBox="0 0 120 120"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="60" cy="60" r="46" />
            <circle cx="60" cy="60" r="34" strokeDasharray="3 5" />
            <path d="M60 4v16M60 100v16M4 60h16M100 60h16M20 20l11 11M89 89l11 11M100 20 89 31M31 89 20 100" />
          </svg>
          <div className={styles.attrRow}>
            <span className={styles.attrIcon}>
              <HeartIcon />
            </span>
            <span className={styles.attrLabel}>VIT:</span>
            <span className={styles.attrValue}>11</span>
          </div>
        </div>
      </div>
    </PanelShell>
  );
}
