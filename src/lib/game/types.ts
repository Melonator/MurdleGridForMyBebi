export const CellState = {
  Empty: 0,
  UserX: 1,
  Check: 2,
  Question: 3,
  AutoX: 4,
} as const;
export type CellState = (typeof CellState)[keyof typeof CellState];

export type Category = 'suspect' | 'weapon' | 'location' | 'motive';

export const CATEGORIES: readonly Category[] = ['suspect', 'weapon', 'location', 'motive'];

export const CATEGORY_LABEL: Record<Category, string> = {
  suspect: 'Suspect',
  weapon: 'Weapon',
  location: 'Location',
  motive: 'Motive',
};

export type PairId =
  | 'weapon-suspect'
  | 'weapon-location'
  | 'location-suspect'
  | 'weapon-motive'
  | 'location-motive'
  | 'motive-suspect';

export const PAIR_IDS: readonly PairId[] = [
  'weapon-suspect',
  'weapon-location',
  'location-suspect',
  'weapon-motive',
  'location-motive',
  'motive-suspect',
];

export const MIN_ITEMS = 3;
export const MAX_ITEMS = 6;

export interface HistoryEntry {
  pair: PairId;
  index: number;
}
