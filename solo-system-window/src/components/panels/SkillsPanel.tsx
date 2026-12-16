import type { ComponentType, SVGProps } from 'react';
import { HoloFrame } from '../ui/HoloFrame';
import { NotchedRail } from '../ui/NotchedRail';
import {
  LockIcon,
  SkillDaggerIcon,
  SkillInstinctIcon,
  SkillPersistenceIcon,
  SkillRecoverIcon,
  SkillWindIcon,
} from '../ui/Icons';
import styles from './SkillsPanel.module.css';

type SkillIcon = ComponentType<Omit<SVGProps<SVGSVGElement>, 'children'>>;

interface SkillEntry {
  name: string;
  kind: string;
  level: string;
  pips: number;
  Icon: SkillIcon;
}

const PASSIVE_SKILLS: readonly SkillEntry[] = [
  {
    name: 'Will to Recover',
    kind: 'Passive · Vitality',
    level: 'Lv. 1',
    pips: 1,
    Icon: SkillRecoverIcon,
  },
  {
    name: 'Persistence',
    kind: 'Passive · Endurance',
    level: 'Lv. 2',
    pips: 2,
    Icon: SkillPersistenceIcon,
  },
  {
    name: 'Dagger Mastery',
    kind: 'Passive · Agility',
    level: 'Lv. 1',
    pips: 1,
    Icon: SkillDaggerIcon,
  },
  {
    name: 'Battle Instinct',
    kind: 'Passive · Perception',
    level: 'Lv. 1',
    pips: 1,
    Icon: SkillInstinctIcon,
  },
];

const LOCKED_SKILL: SkillEntry = {
  name: 'Stealth',
  kind: 'Passive · Shadow',
  level: 'Locked',
  pips: 0,
  Icon: SkillWindIcon,
};

function PipMeter({ count }: { count: number }) {
  return (
    <span className={styles.pips} aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <i key={index} className={index < count ? styles.pipOn : styles.pip} />
      ))}
    </span>
  );
}

/**
 * Layer 4 — the left floating Skills window. A narrower glass slab with the
 * same trapezoid header language, a passive-skill count row, five dark inset
 * rows (four unlocked with level pips, one locked) and a soul-link footer.
 */
export function SkillsPanel() {
  return (
    <section className={styles.shell} aria-labelledby="skills-title">
      <div className={styles.glow} aria-hidden="true" />
      <span className={styles.wisp} aria-hidden="true" />

      <div className={`${styles.body} holo-surface`}>
        <header className={styles.header}>
          <div className={styles.titleBox}>
            <svg
              className={styles.titleFrame}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M0.8 1H99.2L95.8 99H4.2Z"
                stroke="rgba(206, 242, 255, 0.68)"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M4.2 6H95.8L93.2 93H6.8Z"
                stroke="rgba(108, 228, 255, 0.32)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <h2 id="skills-title" className={styles.title}>
              SKILLS
            </h2>
          </div>
        </header>

        <div className={styles.sectionRow}>
          <span className={styles.sectionLabel}>PASSIVE SKILLS</span>
          <span className={styles.sectionCount}>04 / 05</span>
        </div>

        <ul className={styles.list} aria-label="Passive skills">
          {PASSIVE_SKILLS.map(({ name, kind, level, pips, Icon }) => (
            <li key={name} className={styles.row}>
              <span className={styles.rowIcon} aria-hidden="true">
                <Icon />
              </span>
              <span className={styles.rowText}>
                <span className={styles.rowName}>{name}</span>
                <span className={styles.rowKind}>{kind}</span>
              </span>
              <span className={styles.level}>
                <PipMeter count={pips} />
                <span className={styles.levelText}>{level}</span>
              </span>
            </li>
          ))}

          <li className={`${styles.row} ${styles.rowLocked}`}>
            <span className={styles.rowIcon} aria-hidden="true">
              <LOCKED_SKILL.Icon />
            </span>
            <span className={styles.rowText}>
              <span className={styles.rowName}>{LOCKED_SKILL.name}</span>
              <span className={styles.rowKind}>{LOCKED_SKILL.kind}</span>
            </span>
            <span className={styles.level}>
              <LockIcon className={styles.lockIcon} aria-hidden="true" />
              <span className={styles.levelText}>{LOCKED_SKILL.level}</span>
            </span>
          </li>
        </ul>

        <div className={styles.footer} aria-hidden="true">
          <span className={styles.footerLabel}>SOUL LINK</span>
          <span className={styles.footerTrack}>
            <span className={styles.footerFill} />
          </span>
          <span className={styles.footerValue}>SYNCED</span>
        </div>
      </div>

      <HoloFrame variant="skills" />
      <NotchedRail side="left" variant="standard" className={styles.railLeft} />
      <NotchedRail side="right" variant="standard" className={styles.railRight} />
    </section>
  );
}
