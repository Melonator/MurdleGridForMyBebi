<script lang="ts">
  import { fade } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  import { game } from '../game/store.svelte';
  import { CATEGORY_LABEL, MAX_ITEMS, MIN_ITEMS } from '../game/types';
  import EditableText from './EditableText.svelte';
  import Stepper from './Stepper.svelte';
  import Switch from './Switch.svelte';
</script>

<section class="card" aria-labelledby="items-title">
  <header>
    <h2 id="items-title" class="card-title">Case File</h2>
    <div class="controls">
      <Stepper
        label="Items"
        value={game.itemCount}
        min={MIN_ITEMS}
        max={MAX_ITEMS}
        onchange={(n) => game.setItemCount(n)}
      />
      <Switch label="Motive" checked={game.motiveEnabled} onchange={(on) => game.setMotive(on)} />
    </div>
  </header>

  <p class="hint">Tap a name to rename it. Changes show up everywhere it appears in the grid.</p>

  <div class="columns">
    {#each game.categories as category (category)}
      <div class="column" transition:fade={{ duration: prefersReducedMotion.current ? 0 : 180 }}>
        <h3>{CATEGORY_LABEL[category]}</h3>
        <ul>
          {#each game.names[category] as name, i (i)}
            <li>
              <EditableText
                value={name}
                label="{CATEGORY_LABEL[category]} {i + 1} name"
                onsave={(v) => game.rename(category, i, v)}
              />
            </li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>
</section>

<style>
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 20px;
  }

  .controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 24px;
  }

  .hint {
    margin: 6px 0 16px;
    color: var(--label-2);
    font-size: 0.82rem;
  }

  .columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
  }

  h3 {
    margin: 0 0 6px 12px;
    color: var(--label-2);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
    border-radius: 12px;
    background: var(--surface-2);
    overflow: hidden;
  }

  li {
    height: 44px;
    padding: 4px 6px;
  }

  li + li {
    border-top: 1px solid var(--separator);
  }
</style>
