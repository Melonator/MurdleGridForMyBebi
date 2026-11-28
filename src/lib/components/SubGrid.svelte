<script lang="ts">
  import { game } from '../game/store.svelte';
  import { toCol, toRow } from '../game/logic';
  import type { Category, CellState, PairId } from '../game/types';
  import Cell from './Cell.svelte';

  interface Props {
    pair: PairId;
    rowCat: Category;
    colCat: Category;
    n: number;
    states: CellState[];
  }

  let { pair, rowCat, colCat, n, states }: Props = $props();

  const handleClick = (_state: CellState, index: number) => game.clickCell(pair, index);

  const cellLabel = (index: number) =>
    `${game.names[rowCat][toRow(index, n)]} / ${game.names[colCat][toCol(index, n)]}`;
</script>

<div class="sub-grid" style:--n={n} role="group" aria-label="{rowCat} by {colCat}">
  {#each { length: n * n }, index}
    <Cell {index} state={states[index]} label={cellLabel(index)} onclick={handleClick} />
  {/each}
</div>

<style>
  .sub-grid {
    display: grid;
    grid-template-columns: repeat(var(--n), var(--cell));
    grid-auto-rows: var(--cell);
    gap: 1px;
    border: 1px solid var(--grid-edge);
    background: var(--grid-line);
  }
</style>
