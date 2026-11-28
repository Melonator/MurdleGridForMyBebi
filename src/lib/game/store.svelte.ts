import { MediaQuery } from 'svelte/reactivity';
import { getLayout } from './layout';
import { applyAutoFill, emptyGrid, nextState, prevState, remapIndex, resize } from './logic';
import {
  CATEGORIES,
  CATEGORY_LABEL,
  CellState,
  MAX_ITEMS,
  MIN_ITEMS,
  PAIR_IDS,
  type Category,
  type HistoryEntry,
  type PairId,
} from './types';

const STORAGE_KEY = 'bebimurdle:v1';

export type Theme = 'light' | 'dark';

interface Saved {
  itemCount: number;
  motiveEnabled: boolean;
  names: Record<Category, string[]>;
  grids: Record<PairId, CellState[]>;
  history: HistoryEntry[];
  problem: number;
  theme: Theme | null;
}

export const defaultName = (cat: Category, i: number) => `${CATEGORY_LABEL[cat]} ${i + 1}`;

const defaultNames = (n: number) =>
  Object.fromEntries(
    CATEGORIES.map((cat) => [cat, Array.from({ length: n }, (_, i) => defaultName(cat, i))]),
  ) as Record<Category, string[]>;

const defaultGrids = (n: number) =>
  Object.fromEntries(PAIR_IDS.map((p) => [p, emptyGrid(n)])) as Record<PairId, CellState[]>;

function defaults(): Saved {
  return {
    itemCount: MIN_ITEMS,
    motiveEnabled: false,
    names: defaultNames(MIN_ITEMS),
    grids: defaultGrids(MIN_ITEMS),
    history: [],
    problem: 1,
    theme: null,
  };
}

function load(): Saved {
  const base = defaults();
  let raw: unknown;
  try {
    raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
  } catch {
    return base;
  }
  if (!raw || typeof raw !== 'object') return base;
  const s = raw as Partial<Saved>;

  const n =
    Number.isInteger(s.itemCount) && s.itemCount! >= MIN_ITEMS && s.itemCount! <= MAX_ITEMS
      ? s.itemCount!
      : MIN_ITEMS;

  const names = defaultNames(n);
  for (const cat of CATEGORIES) {
    const saved = s.names?.[cat];
    if (!Array.isArray(saved)) continue;
    for (let i = 0; i < n; i++) {
      if (typeof saved[i] === 'string' && saved[i].trim()) names[cat][i] = saved[i];
    }
  }

  const isState = (v: unknown) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 4;
  const grids = defaultGrids(n);
  for (const pair of PAIR_IDS) {
    const saved = s.grids?.[pair];
    if (Array.isArray(saved) && saved.length === n * n && saved.every(isState)) {
      grids[pair] = saved as CellState[];
      applyAutoFill(grids[pair], n);
    }
  }

  const history = Array.isArray(s.history)
    ? s.history.filter(
        (h) =>
          h && PAIR_IDS.includes(h.pair) && Number.isInteger(h.index) && h.index >= 0 && h.index < n * n,
      )
    : [];

  return {
    itemCount: n,
    motiveEnabled: s.motiveEnabled === true,
    names,
    grids,
    history,
    problem: Number.isInteger(s.problem) && s.problem! >= 1 ? s.problem! : 1,
    theme: s.theme === 'light' || s.theme === 'dark' ? s.theme : null,
  };
}

const prefersDark = new MediaQuery('(prefers-color-scheme: dark)');

class Game {
  #initial = load();

  itemCount = $state(this.#initial.itemCount);
  motiveEnabled = $state(this.#initial.motiveEnabled);
  names = $state(this.#initial.names);
  grids = $state(this.#initial.grids);
  history = $state(this.#initial.history);
  problem = $state(this.#initial.problem);
  themePreference = $state<Theme | null>(this.#initial.theme);

  layout = $derived(getLayout(this.motiveEnabled));
  categories = $derived<Category[]>(
    this.motiveEnabled ? ['suspect', 'weapon', 'location', 'motive'] : ['suspect', 'weapon', 'location'],
  );
  visiblePairs = $derived(new Set(this.layout.slots.map((s) => s.pair)));
  canUndo = $derived(this.history.some((h) => this.visiblePairs.has(h.pair)));
  theme = $derived<Theme>(this.themePreference ?? (prefersDark.current ? 'dark' : 'light'));

  constructor() {
    $effect.root(() => {
      $effect(() => {
        const snapshot: Saved = {
          itemCount: this.itemCount,
          motiveEnabled: this.motiveEnabled,
          names: $state.snapshot(this.names),
          grids: $state.snapshot(this.grids),
          history: $state.snapshot(this.history),
          problem: this.problem,
          theme: this.themePreference,
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
        } catch {
        }
      });
      $effect(() => {
        document.documentElement.dataset.theme = this.theme;
      });
    });
  }

  clickCell(pair: PairId, index: number) {
    const states = this.grids[pair];
    if (states[index] === CellState.AutoX) return;
    states[index] = nextState(states[index]);
    applyAutoFill(states, this.itemCount);
    this.history.push({ pair, index });
  }

  undo() {
    const i = this.history.findLastIndex((h) => this.visiblePairs.has(h.pair));
    if (i === -1) return;
    const { pair, index } = this.history[i];
    this.history.splice(i, 1);
    const states = this.grids[pair];
    states[index] = prevState(states[index]);
    applyAutoFill(states, this.itemCount);
  }

  reset() {
    this.grids = defaultGrids(this.itemCount);
    this.history = [];
  }

  setItemCount(n: number) {
    const old = this.itemCount;
    if (n === old || n < MIN_ITEMS || n > MAX_ITEMS) return;
    for (const cat of CATEGORIES) {
      const list = this.names[cat];
      if (n < old) list.length = n;
      else for (let i = old; i < n; i++) list.push(defaultName(cat, i));
    }
    for (const pair of PAIR_IDS) this.grids[pair] = resize(this.grids[pair], old, n);
    this.history = this.history.flatMap((h) => {
      const index = remapIndex(h.index, old, n);
      return index === null ? [] : [{ pair: h.pair, index }];
    });
    this.itemCount = n;
  }

  setMotive(on: boolean) {
    this.motiveEnabled = on;
  }

  rename(cat: Category, i: number, name: string) {
    this.names[cat][i] = name.trim() || defaultName(cat, i);
  }

  setProblem(p: number) {
    if (Number.isInteger(p) && p >= 1) this.problem = p;
  }

  toggleTheme() {
    this.themePreference = this.theme === 'dark' ? 'light' : 'dark';
  }
}

export const game = new Game();
