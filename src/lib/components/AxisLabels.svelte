<script lang="ts">
  import { game } from '../game/store.svelte';
  import { CATEGORY_LABEL, type Category } from '../game/types';
  import EditableText from './EditableText.svelte';

  interface Props {
    category: Category;
    orientation: 'column' | 'row';
  }

  let { category, orientation }: Props = $props();
</script>

<div class={['axis', orientation]} style:--n={game.itemCount}>
  <span class="category">{CATEGORY_LABEL[category]}</span>
  <div class="items">
    {#each game.names[category] as name, i (i)}
      <EditableText
        value={name}
        label="{CATEGORY_LABEL[category]} {i + 1} name"
        vertical={orientation === 'column'}
        onsave={(v) => game.rename(category, i, v)}
      />
    {/each}
  </div>
</div>

<style>
  .axis {
    display: flex;
    font-size: clamp(0.6rem, calc(var(--cell) * 0.44), 0.82rem);
    --text-pad: clamp(1px, calc(var(--cell) * 0.18), 6px);
    color: var(--label);
  }

  .category {
    color: var(--label-2);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .items {
    display: grid;
    gap: 1px;
  }

  .column {
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
    padding: 0 1px 6px;
  }

  .column .category {
    width: 0;
    min-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    text-align: center;
  }

  .column .items {
    grid-template-columns: repeat(var(--n), var(--cell));
    height: clamp(4.5rem, calc(var(--cell) * 4), 7.5rem);
  }

  .row {
    justify-content: flex-end;
    align-items: center;
    gap: 3px;
    width: var(--label-w);
    padding: 1px 4px 1px 0;
  }

  .row .category {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
  }

  .row .items {
    flex: 1;
    min-width: 0;
    grid-auto-rows: var(--cell);
    text-align: end;
  }
</style>
