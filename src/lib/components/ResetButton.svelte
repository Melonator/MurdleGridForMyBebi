<script lang="ts">
  import { game } from '../game/store.svelte';
  import { CellState } from '../game/types';

  let confirming = $state(false);

  let isEmpty = $derived(
    Object.values(game.grids).every((g) => g.every((s) => s === CellState.Empty)),
  );

  function confirmReset() {
    game.reset();
    confirming = false;
  }
</script>

{#if confirming}
  <div class="confirm" role="group" aria-label="Clear the whole grid?">
    <p>Clear the whole grid?</p>
    <div class="actions">
      <button type="button" class="btn" onclick={() => (confirming = false)}>Cancel</button>
      <button type="button" class="btn destructive prominent" onclick={confirmReset}>Clear</button>
    </div>
  </div>
{:else}
  <button type="button" class="btn destructive" disabled={isEmpty} onclick={() => (confirming = true)}>
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M16 10a6 6 0 1 1-1.8-4.3M16 3.5v3.2h-3.2" />
    </svg>
    Reset
  </button>
{/if}

<style>
  .confirm {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px;
    border-radius: var(--radius-control);
    background: var(--surface-2);
  }

  .confirm p {
    font-size: 0.88rem;
    font-weight: 590;
    text-align: center;
  }

  .actions {
    display: flex;
    gap: 6px;
  }

  .actions .btn {
    flex: 1;
    padding: 0 12px;
  }

  svg {
    width: 18px;
    height: 18px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.9;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
