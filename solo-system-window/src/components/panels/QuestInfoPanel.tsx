import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { QuestId, QuestMeta, QuestObjective } from '../../data/quests';
import { AlertCircleIcon } from '../ui/Icons';
import { ItemList, ItemRow } from '../ui/ItemList';
import { PanelHeader } from '../ui/PanelHeader';
import { PanelShell } from '../ui/PanelShell';
import { ConfirmButton } from './ConfirmButton';
import { QuestRow } from './QuestRow';
import styles from './QuestInfoPanel.module.css';

export interface QuestInfoPanelProps {
  quest: QuestMeta;
  objectives: readonly QuestObjective[];
  remaining: number;
  allDone: boolean;
  claimed: boolean;
  onToggleObjective: (id: QuestId) => void;
  /** Announces not-ready or claims the reward when every objective is done. */
  onConfirm: () => void;
}

/**
 * Layer 4 — the center floating Quest Info window. Objectives arrive fully
 * derived from `useQuestState`; each row owns its checkbox and underline
 * fill, while the confirm cluster shakes when objectives remain and pulses
 * when the quest is ready.
 */
export function QuestInfoPanel({
  quest,
  objectives,
  remaining,
  allDone,
  claimed,
  onToggleObjective,
  onConfirm,
}: QuestInfoPanelProps) {
  const reduceMotion = useReducedMotion();
  const [shaking, setShaking] = useState(false);
  const shakeTimer = useRef<number | null>(null);
  const shakeFrame = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current);
      if (shakeFrame.current !== null) window.cancelAnimationFrame(shakeFrame.current);
    },
    [],
  );

  const handleConfirm = () => {
    if (!allDone) {
      // The hook announces that objectives remain (also covers reduced-motion users).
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

  return (
    <PanelShell
      variant="quest"
      labelledBy="quest-title"
      bodyClassName={styles.body}
      railLeftClassName={styles.railLeft}
      railRightClassName={styles.railRight}
    >
      <PanelHeader
        variant="quest"
        titleId="quest-title"
        title={quest.title}
        icon={<AlertCircleIcon />}
      />

      <p className={styles.subtitle}>{quest.subtitle}</p>

      <div className={styles.goal}>
        <h3 className={styles.goalTitle}>{quest.goal}</h3>
        <svg
          className={styles.goalRule}
          viewBox="0 0 140 8"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M2 1.5H138" stroke="var(--color-cyan-core)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          <path d="M16 5.2H124" stroke="var(--color-cyan)" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <ItemList label="Daily quest objectives" className={styles.list}>
        {objectives.map((objective) => (
          <ItemRow key={objective.id}>
            <QuestRow objective={objective} locked={claimed} onToggle={onToggleObjective} />
          </ItemRow>
        ))}
      </ItemList>

      <p
        className={[styles.warning, shaking ? styles.warningNudge : ''].filter(Boolean).join(' ')}
      >
        <strong className={styles.warningLead}>WARNING:</strong> Failure to complete the daily
        quest will result in an appropriate <span className={styles.penalty}>penalty.</span>
      </p>

      <ConfirmButton
        allDone={allDone}
        claimed={claimed}
        remaining={remaining}
        shaking={shaking}
        onConfirm={handleConfirm}
      />
    </PanelShell>
  );
}
