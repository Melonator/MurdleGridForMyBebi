<script lang="ts">
  import BackButton from './lib/components/BackButton.svelte';
  import GameItems from './lib/components/GameItems.svelte';
  import Grid from './lib/components/Grid.svelte';
  import Picker from './lib/components/Picker.svelte';
  import ResetButton from './lib/components/ResetButton.svelte';
  import ThemeToggle from './lib/components/ThemeToggle.svelte';
</script>

<main>
  <header class="masthead">
    <div>
      <h1>Murdle Grid</h1>
      <p class="dedication">(built for my lovely girlfriend)</p>
    </div>
    <ThemeToggle />
  </header>

  <GameItems />

  <section class="card board" aria-labelledby="grid-title">
    <h2 id="grid-title" class="visually-hidden">Deduction grid</h2>
    <div class="grid-wrap">
      <Grid />
    </div>
    <div class="tools">
      <BackButton />
      <ResetButton />
    </div>
  </section>

  <Picker />
</main>

<style>
  main {
    display: flex;
    flex-direction: column;
    gap: 20px;
    max-width: 980px;
    margin: 0 auto;
    padding: 32px 20px 56px;
  }

  .masthead {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding: 0 4px;
  }

  h1 {
    font-family: var(--font-display);
    font-size: clamp(2rem, 6vw, 2.75rem);
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.1;
  }

  .dedication {
    margin-top: 2px;
    font-family: var(--font-script);
    font-size: 1.35rem;
    color: var(--heart);
  }

  .board {
    display: flex;
    gap: 20px;
    align-items: flex-start;
  }

  .grid-wrap {
    flex: 1;
    min-width: 0;
  }

  .tools {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 11rem;
  }

  .tools :global(.btn) {
    width: 100%;
  }

  @media (max-width: 720px) {
    main {
      padding: 20px 12px 40px;
      gap: 16px;
    }

    main :global(.card) {
      padding: 16px 14px;
    }
  }

  @media (max-width: 900px) {
    .board {
      flex-direction: column;
      align-items: stretch;
    }

    .tools {
      flex-direction: row;
      width: auto;
    }

    .tools > :global(*) {
      flex: 1;
    }
  }
</style>
