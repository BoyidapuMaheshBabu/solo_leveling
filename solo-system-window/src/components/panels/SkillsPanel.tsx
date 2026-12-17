import type { SkillEntry, SkillIconKey } from '../../data/skills';
import { ItemList, ItemRow } from '../ui/ItemList';
import { PanelHeader } from '../ui/PanelHeader';
import { PanelShell } from '../ui/PanelShell';
import {
  LockIcon,
  SkillDaggerIcon,
  SkillInstinctIcon,
  SkillPersistenceIcon,
  SkillRecoverIcon,
  SkillWindIcon,
} from '../ui/Icons';
import styles from './SkillsPanel.module.css';

const SKILL_ICONS: Record<SkillIconKey, typeof SkillRecoverIcon> = {
  recover: SkillRecoverIcon,
  persistence: SkillPersistenceIcon,
  dagger: SkillDaggerIcon,
  instinct: SkillInstinctIcon,
  wind: SkillWindIcon,
};

export interface SkillsPanelProps {
  skills: readonly SkillEntry[];
}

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
 * Layer 4 — the left floating Skills window. Rows arrive from data; unlocked
 * skills show level pips, while locked rows swap the pips for a lock glyph and
 * take the dimmed locked treatment.
 */
export function SkillsPanel({ skills }: SkillsPanelProps) {
  const unlocked = skills.filter((skill) => !skill.locked).length;
  const countLabel = `${String(unlocked).padStart(2, '0')} / ${String(skills.length).padStart(2, '0')}`;

  return (
    <PanelShell
      variant="skills"
      labelledBy="skills-title"
      bodyClassName={styles.body}
      railLeftClassName={styles.railLeft}
      railRightClassName={styles.railRight}
    >
      <PanelHeader variant="skills" titleId="skills-title" title="SKILLS" />

      <div className={styles.sectionRow}>
        <span className={styles.sectionLabel}>PASSIVE SKILLS</span>
        <span className={styles.sectionCount}>{countLabel}</span>
      </div>

      <ItemList label="Passive skills" className={styles.list}>
        {skills.map((skill) => {
          const Icon = SKILL_ICONS[skill.icon];
          return (
            <ItemRow
              key={skill.id}
              className={[styles.row, skill.locked ? styles.rowLocked : ''].filter(Boolean).join(' ')}
            >
              <span className={styles.rowIcon} aria-hidden="true">
                <Icon />
              </span>
              <span className={styles.rowText}>
                <span className={styles.rowName}>{skill.name}</span>
                <span className={styles.rowKind}>{skill.kind}</span>
              </span>
              <span className={styles.level}>
                {skill.locked ? (
                  <LockIcon className={styles.lockIcon} aria-hidden="true" />
                ) : (
                  <PipMeter count={skill.pips} />
                )}
                <span className={styles.levelText}>{skill.level}</span>
              </span>
            </ItemRow>
          );
        })}
      </ItemList>

      <div className={styles.footer} aria-hidden="true">
        <span className={styles.footerLabel}>SOUL LINK</span>
        <span className={styles.footerTrack}>
          <span className={styles.footerFill} />
        </span>
        <span className={styles.footerValue}>SYNCED</span>
      </div>
    </PanelShell>
  );
}
