export type SkillIconKey = 'recover' | 'persistence' | 'dagger' | 'instinct' | 'wind';

export interface SkillEntry {
  id: string;
  name: string;
  kind: string;
  level: string;
  /** Filled pips out of three; locked rows render a lock glyph instead. */
  pips: number;
  icon: SkillIconKey;
  locked?: boolean;
}

export const PASSIVE_SKILLS: readonly SkillEntry[] = [
  {
    id: 'will-to-recover',
    name: 'Will to Recover',
    kind: 'Passive · Vitality',
    level: 'Lv. 1',
    pips: 1,
    icon: 'recover',
  },
  {
    id: 'persistence',
    name: 'Persistence',
    kind: 'Passive · Endurance',
    level: 'Lv. 2',
    pips: 2,
    icon: 'persistence',
  },
  {
    id: 'dagger-mastery',
    name: 'Dagger Mastery',
    kind: 'Passive · Agility',
    level: 'Lv. 1',
    pips: 1,
    icon: 'dagger',
  },
  {
    id: 'battle-instinct',
    name: 'Battle Instinct',
    kind: 'Passive · Perception',
    level: 'Lv. 1',
    pips: 1,
    icon: 'instinct',
  },
  {
    id: 'stealth',
    name: 'Stealth',
    kind: 'Passive · Shadow',
    level: 'Locked',
    pips: 0,
    icon: 'wind',
    locked: true,
  },
];
