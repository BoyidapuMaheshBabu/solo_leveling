import type { StatusStats } from '../../data/status';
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

export interface StatusPanelProps {
  level: number;
  job: string;
  title: string;
  stats: StatusStats;
}

interface AttrRowProps {
  icon: typeof StrengthIcon;
  label: string;
  value: number;
}

function AttrRow({ icon: Icon, label, value }: AttrRowProps) {
  return (
    <div className={styles.attrRow}>
      <span className={styles.attrIcon}>
        <Icon />
      </span>
      <span className={styles.attrLabel}>{label}</span>
      <span className={styles.attrValue}>{value}</span>
    </div>
  );
}

/**
 * Layer 3 — the core HUD window. The status slab renders the profile, vital
 * gauges and attribute grid from props; a heavy notched column runs down its
 * right.
 */
export function StatusPanel({ level, job, title, stats }: StatusPanelProps) {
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
        <p className={styles.level} aria-label={`Level ${level}`}>
          <span className={styles.levelNum} aria-hidden="true">
            {level}
          </span>
          <span className={styles.levelLabel} aria-hidden="true">
            LEVEL
          </span>
        </p>

        <dl className={styles.meta}>
          <div className={styles.metaRow}>
            <dt>JOB:</dt>
            <dd>{job}</dd>
          </div>
          <div className={styles.metaRow}>
            <dt>TITLE:</dt>
            <dd>{title}</dd>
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
            <StatBar
              value={stats.hp}
              max={stats.hpMax}
              label={`HP: ${stats.hp} of ${stats.hpMax}`}
              delay={0.68}
            />
            <span className={styles.reading}>
              <strong>{stats.hp}</strong>
              <span>/{stats.hpMax}</span>
            </span>
          </div>
        </div>

        <div className={styles.vital}>
          <div className={styles.vitalGlyph}>
            <FlaskIcon />
            <span>MP</span>
          </div>
          <div className={styles.vitalGauge}>
            <StatBar
              value={stats.mp}
              max={stats.mpMax}
              label={`MP: ${stats.mp} of ${stats.mpMax}`}
              tone="blue"
              delay={0.8}
            />
            <span className={styles.reading}>
              <strong>{stats.mp}</strong>
              <span>/{stats.mpMax}</span>
            </span>
          </div>
        </div>

        <div className={styles.fatigue}>
          <FatigueIcon />
          <span className={styles.fatigueText}>
            FATIGUE: <strong>{stats.fatigue}</strong>
          </span>
        </div>
      </div>

      <div className={`${styles.inset} ${styles.attributes}`}>
        <div className={styles.attrCol}>
          <AttrRow icon={StrengthIcon} label="STR:" value={stats.str} />
          <AttrRow icon={BootIcon} label="AGI:" value={stats.agi} />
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
          <AttrRow icon={HeartIcon} label="VIT:" value={stats.vit} />
        </div>
      </div>
    </PanelShell>
  );
}
