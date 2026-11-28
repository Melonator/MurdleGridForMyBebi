import type { Category, PairId } from './types';

export interface SubGridSlot {
  pair: PairId;
  rowCat: Category;
  colCat: Category;
  gridRow: number;
  gridCol: number;
}

export interface GridLayout {
  columns: Category[];
  rows: Category[];
  slots: SubGridSlot[];
}

const THREE: GridLayout = {
  columns: ['suspect', 'location'],
  rows: ['weapon', 'location'],
  slots: [
    { pair: 'weapon-suspect', rowCat: 'weapon', colCat: 'suspect', gridRow: 1, gridCol: 1 },
    { pair: 'weapon-location', rowCat: 'weapon', colCat: 'location', gridRow: 1, gridCol: 2 },
    { pair: 'location-suspect', rowCat: 'location', colCat: 'suspect', gridRow: 2, gridCol: 1 },
  ],
};

const FOUR: GridLayout = {
  columns: ['suspect', 'motive', 'location'],
  rows: ['weapon', 'location', 'motive'],
  slots: [
    { pair: 'weapon-suspect', rowCat: 'weapon', colCat: 'suspect', gridRow: 1, gridCol: 1 },
    { pair: 'weapon-motive', rowCat: 'weapon', colCat: 'motive', gridRow: 1, gridCol: 2 },
    { pair: 'weapon-location', rowCat: 'weapon', colCat: 'location', gridRow: 1, gridCol: 3 },
    { pair: 'location-suspect', rowCat: 'location', colCat: 'suspect', gridRow: 2, gridCol: 1 },
    { pair: 'location-motive', rowCat: 'location', colCat: 'motive', gridRow: 2, gridCol: 2 },
    { pair: 'motive-suspect', rowCat: 'motive', colCat: 'suspect', gridRow: 3, gridCol: 1 },
  ],
};

export function getLayout(motiveEnabled: boolean): GridLayout {
  return motiveEnabled ? FOUR : THREE;
}
