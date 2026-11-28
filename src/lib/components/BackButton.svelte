<script lang="ts">
  import { game } from '../game/store.svelte';

  function onkeydown(e: KeyboardEvent) {
    const target = e.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable]')) return;
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && game.canUndo) {
      e.preventDefault();
      game.undo();
    }
  }
</script>

<svelte:window {onkeydown} />

<button type="button" class="btn" disabled={!game.canUndo} onclick={() => game.undo()} title="Undo last move (Ctrl+Z)">
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 3.5 8.5l4 4M4 8.5h7.5a5 5 0 0 1 0 10H9" /></svg>
  Back
</button>

<style>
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
