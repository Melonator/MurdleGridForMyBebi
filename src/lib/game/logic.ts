import { CellState } from './types';

export const toRow = (index: number, n: number) => Math.floor(index / n);
export const toCol = (index: number, n: number) => index % n;

const CYCLE: CellState[] = [CellState.Empty, CellState.UserX, CellState.Check, CellState.Question];

export function nextState(s: CellState): CellState {
  if (s === CellState.AutoX) return s;
  return CYCLE[(CYCLE.indexOf(s) + 1) % CYCLE.length];
}

export function prevState(s: CellState): CellState {
  const i = s === CellState.AutoX ? 0 : CYCLE.indexOf(s);
  return CYCLE[(i - 1 + CYCLE.length) % CYCLE.length];
}

export const emptyGrid = (n: number): CellState[] => Array(n * n).fill(CellState.Empty);

export function applyAutoFill(states: CellState[], n: number): void {
  const rowHasCheck = Array<boolean>(n).fill(false);
  const colHasCheck = Array<boolean>(n).fill(false);
  for (let i = 0; i < n * n; i++) {
    if (states[i] === CellState.Check) {
      rowHasCheck[toRow(i, n)] = true;
      colHasCheck[toCol(i, n)] = true;
    }
  }
  for (let i = 0; i < n * n; i++) {
    const s = states[i];
    if (s !== CellState.Empty && s !== CellState.AutoX) continue;
    const filled = rowHasCheck[toRow(i, n)] || colHasCheck[toCol(i, n)];
    const want = filled ? CellState.AutoX : CellState.Empty;
    if (s !== want) states[i] = want;
  }
}

export function resize(states: CellState[], oldN: number, newN: number): CellState[] {
  const out = emptyGrid(newN);
  const keep = Math.min(oldN, newN);
  for (let r = 0; r < keep; r++) {
    for (let c = 0; c < keep; c++) {
      out[r * newN + c] = states[r * oldN + c] ?? CellState.Empty;
    }
  }
  applyAutoFill(out, newN);
  return out;
}

export function remapIndex(index: number, oldN: number, newN: number): number | null {
  const r = toRow(index, oldN);
  const c = toCol(index, oldN);
  return r < newN && c < newN ? r * newN + c : null;
}

export const normalize = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');
