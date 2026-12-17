import { motion, useReducedMotion } from 'framer-motion';
import type { QuestId, QuestObjective } from '../../data/quests';
import { CheckIcon } from '../ui/Icons';
import styles from './QuestRow.module.css';

interface QuestRowProps {
  objective: QuestObjective;
  /** Claimed quests lock every row so objectives can no longer be toggled. */
  locked: boolean;
  onToggle: (id: QuestId) => void;
}

/**
 * One checkbox objective row: label, [open/done] counter, check glyph and the
 * underline progress fill. The whole row is the checkbox target so pointer and
 * keyboard (Space/Enter) both toggle it.
 */
export function QuestRow({ objective, locked, onToggle }: QuestRowProps) {
  const reduceMotion = useReducedMotion();
  const { id, label, openLabel, doneLabel, done } = objective;

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={done}
      aria-disabled={locked || undefined}
      className={[styles.row, done ? styles.rowDone : '', locked ? styles.rowLocked : '']
        .filter(Boolean)
        .join(' ')}
      onClick={() => {
        if (!locked) onToggle(id);
      }}
    >
      <span className={styles.rowLabel}>{label}</span>
      <span className={styles.counter}>{done ? doneLabel : openLabel}</span>
      <span className={styles.checkbox} aria-hidden="true">
        <CheckIcon className={styles.checkIcon} />
      </span>
      <span className={styles.rowTrack} aria-hidden="true">
        <motion.span
          className={styles.rowFill}
          initial={false}
          animate={{ scaleX: done ? 1 : 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.55,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      </span>
    </button>
  );
}
