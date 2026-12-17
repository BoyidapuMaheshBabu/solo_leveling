import { useMemo, useState } from 'react';
import {
  EMPTY_QUEST_PROGRESS,
  QUESTS,
  type QuestId,
  type QuestObjective,
  type QuestProgress,
} from '../data/quests';

const remainingLabel = (remaining: number) =>
  `${remaining} ${remaining === 1 ? 'objective' : 'objectives'} remaining`;

const completeProgress = (): QuestProgress =>
  QUESTS.reduce<QuestProgress>(
    (progress, quest) => {
      progress[quest.id] = true;
      return progress;
    },
    { ...EMPTY_QUEST_PROGRESS },
  );

export interface QuestState {
  /** Objectives joined with their completion flag, in display order. */
  objectives: QuestObjective[];
  /** Number of objectives still open. */
  remaining: number;
  allDone: boolean;
  /** True when every objective is open and the reward is unclaimed. */
  pristine: boolean;
  claimed: boolean;
  summonKey: number;
  pulseKey: number;
  announcement: string;
  toggleObjective: (id: QuestId) => void;
  /** Confirm button: announces not-ready, or claims + pulses when all done. */
  confirmQuest: () => void;
  /** Demo dock "Complete Quest": fills every objective and fires the pulse. */
  completeQuest: () => void;
  resetQuest: () => void;
  summon: () => void;
}

/**
 * Single source of truth for quest progress, claim state, replay keys and
 * live-region announcements. Derived counts are computed once here instead of
 * being recomputed inside individual panels.
 */
export function useQuestState(): QuestState {
  const [progress, setProgress] = useState<QuestProgress>({ ...EMPTY_QUEST_PROGRESS });
  const [claimed, setClaimed] = useState(false);
  const [summonKey, setSummonKey] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  const objectives = useMemo<QuestObjective[]>(
    () => QUESTS.map((quest) => ({ ...quest, done: progress[quest.id] })),
    [progress],
  );

  const remaining = objectives.reduce(
    (count, objective) => count + (objective.done ? 0 : 1),
    0,
  );
  const allDone = remaining === 0;
  const pristine = remaining === QUESTS.length && !claimed;

  const toggleObjective = (id: QuestId) => {
    if (claimed) return;

    const next: QuestProgress = { ...progress, [id]: !progress[id] };
    const nextRemaining = QUESTS.reduce(
      (count, quest) => count + (next[quest.id] ? 0 : 1),
      0,
    );
    const label = remainingLabel(nextRemaining);
    const quest = QUESTS.find((entry) => entry.id === id);

    setProgress(next);

    if (quest) {
      setAnnouncement(
        next[id]
          ? nextRemaining === 0
            ? 'All objectives cleared. Confirm to claim your reward.'
            : `${quest.label} complete. ${label}.`
          : `${quest.label} reopened. ${label}.`,
      );
    }
  };

  const confirmQuest = () => {
    if (claimed) return;
    if (!allDone) {
      setAnnouncement('Quest not ready. Complete all four objectives first.');
      return;
    }
    setClaimed(true);
    setPulseKey((key) => key + 1);
    setAnnouncement('Daily quest complete. Reward claimed.');
  };

  const completeQuest = () => {
    const wasClaimed = claimed;
    if (!allDone) setProgress(completeProgress());
    if (!claimed) setClaimed(true);
    setPulseKey((key) => key + 1);
    setAnnouncement(
      wasClaimed
        ? 'Completion pulse replayed.'
        : 'Daily quest completed. Completion pulse triggered.',
    );
  };

  const resetQuest = () => {
    setProgress({ ...EMPTY_QUEST_PROGRESS });
    setClaimed(false);
    setAnnouncement('Daily quest reset. All objectives reopened.');
  };

  const summon = () => {
    setSummonKey((key) => key + 1);
    setAnnouncement('System window summoned.');
  };

  return {
    objectives,
    remaining,
    allDone,
    pristine,
    claimed,
    summonKey,
    pulseKey,
    announcement,
    toggleObjective,
    confirmQuest,
    completeQuest,
    resetQuest,
    summon,
  };
}
