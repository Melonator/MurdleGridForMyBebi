<script lang="ts">
  import { CellState } from '../game/types';

  interface Props {
    index: number;
    state: CellState;
    label: string;
    onclick: (state: CellState, index: number) => void;
  }

  let { index, state, label, onclick }: Props = $props();

  const STATE_NAME: Record<CellState, string> = {
    [CellState.Empty]: 'empty',
    [CellState.UserX]: 'ruled out',
    [CellState.Check]: 'match',
    [CellState.Question]: 'maybe',
    [CellState.AutoX]: 'ruled out automatically',
  };

  let auto = $derived(state === CellState.AutoX);
</script>

<button
  type="button"
  class={[
    'cell',
    {
      x: state === CellState.UserX,
      check: state === CellState.Check,
      question: state === CellState.Question,
      auto,
    },
  ]}
  aria-label="{label}: {STATE_NAME[state]}"
  aria-disabled={auto}
  onclick={() => {
    if (!auto) onclick(state, index);
  }}
>
  {#if state === CellState.UserX || state === CellState.AutoX}
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
  {:else if state === CellState.Check}
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.6l3.1 3L12.8 4.6" /></svg>
  {:else if state === CellState.Question}
    <span class="q" aria-hidden="true">?</span>
  {/if}
</button>

<style>
  .cell {
    display: grid;
    place-items: center;
    width: var(--cell);
    height: var(--cell);
    padding: 0;
    border: none;
    background: var(--surface);
    color: var(--label);
    transition: background-color 0.12s ease;
  }

  .cell:hover:not(.auto) {
    background: color-mix(in srgb, var(--accent) 10%, var(--surface));
  }

  .cell:focus-visible {
    position: relative;
    z-index: 1;
    border-radius: 4px;
  }

  .auto {
    cursor: default;
    color: var(--label-2);
  }

  .auto svg {
    opacity: 0.45;
    stroke-width: 1.5;
  }

  .check {
    background: var(--check-bg);
    color: var(--check);
  }

  .check svg {
    stroke-width: 2.4;
  }

  .question {
    color: var(--question);
  }

  .q {
    font-weight: 700;
    font-size: calc(var(--cell) * 0.5);
    line-height: 1;
  }

  svg {
    width: calc(var(--cell) * 0.5);
    height: calc(var(--cell) * 0.5);
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
