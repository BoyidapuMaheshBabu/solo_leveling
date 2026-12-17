import { ResetIcon, SealCheckIcon, SparkIcon } from './ui/Icons';
import styles from './ControlBar.module.css';

export interface ControlBarProps {
  /** Disables Reset while every objective is open and nothing is claimed. */
  pristine: boolean;
  onSummon: () => void;
  onCompleteQuest: () => void;
  onReset: () => void;
}

/**
 * In-flow demo dock rendered as the app-shell footer. Buttons are sibling grid
 * rows below the scrollable stage, so they never cover SKILLS/STATUS content.
 */
export function ControlBar({
  pristine,
  onSummon,
  onCompleteQuest,
  onReset,
}: ControlBarProps) {
  return (
    <footer className={styles.dockWrap}>
      <div className={styles.dockFrame}>
        <div className={styles.dock} role="group" aria-label="System demo controls">
          <span className={styles.dockLabel} aria-hidden="true">
            DEMO
          </span>
          <button
            type="button"
            className={styles.control}
            onClick={onSummon}
            title="Replay the system summon entrance"
          >
            <SparkIcon aria-hidden="true" />
            Summon
          </button>
          <button
            type="button"
            className={`${styles.control} ${styles.primary}`}
            onClick={onCompleteQuest}
            title="Complete every objective and fire the completion pulse"
          >
            <SealCheckIcon aria-hidden="true" />
            Complete Quest
          </button>
          <button
            type="button"
            className={styles.control}
            onClick={onReset}
            disabled={pristine}
            title="Reset quest progress and claimed state"
          >
            <ResetIcon aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </footer>
  );
}
