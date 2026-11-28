<script lang="ts">
  import { game } from '../game/store.svelte';
  import AxisLabels from './AxisLabels.svelte';
  import SubGrid from './SubGrid.svelte';

  let layout = $derived(game.layout);
</script>

<div class="fit">
  <div class="grid" style:--cols={layout.columns.length} style:--n={game.itemCount}>
    {#each layout.columns as category, c (category)}
      <div class="col-label" style:grid-row="1" style:grid-column={c + 2}>
        <AxisLabels {category} orientation="column" />
      </div>
    {/each}

    {#each layout.rows as category, r (category)}
      <div class="row-label" style:grid-row={r + 2} style:grid-column="1">
        <AxisLabels {category} orientation="row" />
      </div>
    {/each}

    {#each layout.slots as slot (slot.pair)}
      <div style:grid-row={slot.gridRow + 1} style:grid-column={slot.gridCol + 1}>
        <SubGrid
          pair={slot.pair}
          rowCat={slot.rowCat}
          colCat={slot.colCat}
          n={game.itemCount}
          states={game.grids[slot.pair]}
        />
      </div>
    {/each}
  </div>
</div>

<style>
  .fit {
    container-type: inline-size;
  }

  .grid {
    --label-w: clamp(5rem, 22cqi, 8rem);
    --cell: min(
      32px,
      calc((100cqi - var(--label-w) - var(--cols) * (5px + var(--n) * 1px)) / (var(--cols) * var(--n)))
    );
    display: grid;
    grid-template-columns: var(--label-w) repeat(var(--cols), max-content);
    gap: 4px;
    width: max-content;
    margin-inline: auto;
  }

  .col-label {
    align-self: end;
  }

  .row-label {
    min-width: 0;
  }
</style>
