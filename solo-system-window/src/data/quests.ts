export type QuestId = 'pushups' | 'situps' | 'squats' | 'running';

export interface QuestDefinition {
  id: QuestId;
  label: string;
  target: number;
  /** Counter shown while the objective is open, e.g. [0/100]. */
  openLabel: string;
  /** Counter shown once the objective is complete, e.g. [100/100]. */
  doneLabel: string;
}

export const QUESTS: readonly QuestDefinition[] = [
  {
    id: 'pushups',
    label: 'Push-ups',
    target: 100,
    openLabel: '[0/100]',
    doneLabel: '[100/100]',
  },
  {
    id: 'situps',
    label: 'Sit-ups',
    target: 100,
    openLabel: '[0/100]',
    doneLabel: '[100/100]',
  },
  {
    id: 'squats',
    label: 'Squats',
    target: 100,
    openLabel: '[0/100]',
    doneLabel: '[100/100]',
  },
  {
    id: 'running',
    label: 'Running',
    target: 10,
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

export const ALL_QUESTS_DONE: QuestProgress = {
  pushups: true,
  situps: true,
  squats: true,
  running: true,
};
