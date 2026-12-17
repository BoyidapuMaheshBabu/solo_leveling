export interface StatusStats {
  hp: number;
  hpMax: number;
  mp: number;
  mpMax: number;
  fatigue: number;
  str: number;
  agi: number;
  vit: number;
}

export interface CharacterProfile {
  level: number;
  job: string;
  title: string;
  stats: StatusStats;
}

export const DEFAULT_CHARACTER: CharacterProfile = {
  level: 2,
  job: 'None',
  title: 'None',
  stats: {
    hp: 220,
    hpMax: 220,
    mp: 22,
    mpMax: 22,
    fatigue: 3,
    str: 32,
    agi: 11,
    vit: 11,
  },
};
