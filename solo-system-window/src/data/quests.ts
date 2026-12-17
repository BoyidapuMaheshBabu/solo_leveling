export type QuestId = 'pushups' | 'situps' | 'squats' | 'running';

export interface QuestDefinition {
  id: QuestId;
  label: string;
  /** Counter shown while the objective is open, e.g. [0/100]. */
  openLabel: string;
  /** Counter shown once the objective is complete, e.g. [100/100]. */
  doneLabel: string;
}

export const QUESTS: readonly QuestDefinition[] = [
  {
    id: 'pushups',
    label: 'Push-ups',
    openLabel: '[0/100]',
    doneLabel: '[100/100]',
  },
  {
    id: 'situps',
    label: 'Sit-ups',
    openLabel: '[0/100]',
    doneLabel: '[100/100]',
  },
  {
    id: 'squats',
    label: 'Squats',
    openLabel: '[0/100]',
    doneLabel: '[100/100]',
  },
  {
    id: 'running',
    label: 'Running',
    openLabel: '[0/10km]',
    doneLabel: '[10/10km]',
  },
] as const;

export type QuestProgress = Record<QuestId, boolean>;

export const EMPTY_QUEST_PROGRESS: QuestProgress = {
  pushups: false,
  situps: false,
  squats: false,
  running: false,
};

/** Quest definition joined with its current completion state. */
export interface QuestObjective extends QuestDefinition {
  done: boolean;
}

/** Static copy for the quest window header and goal block. */
export interface QuestMeta {
  title: string;
  subtitle: string;
  goal: string;
}

export const DAILY_QUEST: QuestMeta = {
  title: 'QUEST INFO',
  subtitle: '[Daily Quest: Strength Training has arrived.]',
  goal: 'GOAL',
};
