import { CheckIcon } from '../ui/Icons';
import styles from './ConfirmButton.module.css';

interface ConfirmButtonProps {
  allDone: boolean;
  claimed: boolean;
  remaining: number;
  /** Drives the shake nudge class while a not-ready click is rejected. */
  shaking: boolean;
  /** Announces not-ready, or claims the reward when every objective is done. */
  onConfirm: () => void;
}

/**
 * Quest confirm cluster: the stamp button plus its live hint line. The button
 * stays focusable and clickable while not-ready (`aria-disabled`, never
 * `disabled`) so pointer/keyboard clicks can trigger the live announcement.
 */
export function ConfirmButton({
  allDone,
  claimed,
  remaining,
  shaking,
  onConfirm,
}: ConfirmButtonProps) {
  const hint = claimed
    ? 'Daily quest cleared'
    : allDone
      ? 'All objectives cleared — confirm to claim'
      : `${remaining} ${remaining === 1 ? 'objective' : 'objectives'} remaining`;

  const ariaDisabled = !allDone || claimed;

  const ariaLabel = claimed
    ? 'Daily quest already cleared'
    : allDone
      ? 'Confirm daily quest completion'
      : 'Confirm daily quest completion — objectives remaining';

  return (
    <div className={styles.confirmZone}>
      <button
        type="button"
        className={[
          styles.confirm,
          allDone && !claimed ? styles.confirmReady : '',
          claimed ? styles.confirmClaimed : '',
          shaking ? styles.confirmShake : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label={ariaLabel}
        aria-disabled={ariaDisabled}
        aria-describedby="quest-hint"
        onClick={onConfirm}
      >
        <CheckIcon />
      </button>
      <p
        id="quest-hint"
        className={[
          styles.hint,
          allDone && !claimed ? styles.hintReady : '',
          claimed ? styles.hintClaimed : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {hint}
      </p>
    </div>
  );
}
