import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { QUESTS, type QuestId, type QuestProgress } from '../../data/quests';
import { AlertCircleIcon, CheckIcon } from '../ui/Icons';
import { HoloFrame } from '../ui/HoloFrame';
import { NotchedRail } from '../ui/NotchedRail';
import styles from './QuestInfoPanel.module.css';

export interface QuestInfoPanelProps {
  progress: QuestProgress;
  claimed: boolean;
  onToggle: (id: QuestId) => void;
  onConfirm: () => void;
}

/**
 * Layer 4 — the center floating Quest Info window. The whole row is the
 * checkbox (role="checkbox", keyboard operable), each row carries its own
 * counter, check state and underline progress fill; the centered confirm
 * box shakes when objectives remain and pulses when the quest is ready.
 */
export function QuestInfoPanel({
  progress,
  claimed,
  onToggle,
  onConfirm,
}: QuestInfoPanelProps) {
  const reduceMotion = useReducedMotion();
  const [shaking, setShaking] = useState(false);
  const shakeTimer = useRef<number | null>(null);
  const shakeFrame = useRef<number | null>(null);

  const doneCount = QUESTS.reduce((count, quest) => count + (progress[quest.id] ? 1 : 0), 0);
  const allDone = doneCount === QUESTS.length;
  const remaining = QUESTS.length - doneCount;

  useEffect(
    () => () => {
      if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current);
      if (shakeFrame.current !== null) window.cancelAnimationFrame(shakeFrame.current);
    },
    [],
  );

  const handleConfirm = () => {
    if (!allDone) {
      // App announces that objectives remain (also covers reduced-motion users).
      onConfirm();
      if (!reduceMotion) {
        if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current);
        if (shakeFrame.current !== null) window.cancelAnimationFrame(shakeFrame.current);
        setShaking(false);
        shakeFrame.current = window.requestAnimationFrame(() => {
          shakeFrame.current = null;
          setShaking(true);
        });
        shakeTimer.current = window.setTimeout(() => setShaking(false), 460);
      }
      return;
    }

    if (!claimed) onConfirm();
  };

  const hint = claimed
    ? 'Daily quest cleared'
    : allDone
      ? 'All objectives cleared — confirm to claim'
      : `${remaining} ${remaining === 1 ? 'objective' : 'objectives'} remaining`;

  const confirmDisabled = !allDone || claimed;

  return (
    <section className={styles.shell} aria-labelledby="quest-title">
      <div className={styles.glow} aria-hidden="true" />
      <span className={`${styles.wisp} ${styles.wispLeft}`} aria-hidden="true" />
      <span className={`${styles.wisp} ${styles.wispRight}`} aria-hidden="true" />

      <div className={`${styles.body} holo-surface`}>
        <header className={styles.header}>
          <span className={styles.alertIcon} aria-hidden="true">
            <AlertCircleIcon />
          </span>
          <div className={styles.titleBox}>
            <h2 id="quest-title" className={styles.title}>
              QUEST INFO
            </h2>
          </div>
        </header>

        <p className={styles.subtitle}>[Daily Quest: Strength Training has arrived.]</p>

        <div className={styles.goal}>
          <h3 className={styles.goalTitle}>GOAL</h3>
          <svg
            className={styles.goalRule}
            viewBox="0 0 140 8"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M2 1.5H138" stroke="#d8f7ff" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
            <path d="M16 5.2H124" stroke="#33c8ff" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <ul className={styles.list} aria-label="Daily quest objectives">
          {QUESTS.map((quest) => {
            const done = progress[quest.id];
            return (
              <li key={quest.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-disabled={claimed || undefined}
                  className={[styles.row, done ? styles.rowDone : '', claimed ? styles.rowLocked : '']
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => {
                    if (!claimed) onToggle(quest.id);
                  }}
                >
                  <span className={styles.rowLabel}>{quest.label}</span>
                  <span className={styles.counter}>{done ? quest.doneLabel : quest.openLabel}</span>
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
              </li>
            );
          })}
        </ul>

        <p
          className={[styles.warning, shaking ? styles.warningNudge : ''].filter(Boolean).join(' ')}
        >
          <strong className={styles.warningLead}>WARNING:</strong> Failure to complete the daily
          quest will result in an appropriate <span className={styles.penalty}>penalty.</span>
        </p>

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
            aria-label={
              claimed
                ? 'Daily quest already cleared'
                : allDone
                  ? 'Confirm daily quest completion'
                  : 'Confirm daily quest completion — objectives remaining'
            }
            aria-disabled={confirmDisabled}
            aria-describedby="quest-hint"
            onClick={handleConfirm}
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
      </div>

      <HoloFrame variant="quest" />
      <NotchedRail side="left" variant="standard" className={styles.railLeft} />
      <NotchedRail side="right" variant="standard" className={styles.railRight} />
    </section>
  );
}
