<script lang="ts">
  import answersJson from '../../data/answers.json';
  import { game } from '../game/store.svelte';
  import { normalize } from '../game/logic';
  import type { Category } from '../game/types';
  import Stepper from './Stepper.svelte';

  type Key = 'who' | 'how' | 'where' | 'why';
  type Answer = Partial<Record<Key, string>>;
  type Result = 'correct' | 'wrong' | 'none';

  const answers = answersJson as Record<string, Answer>;

  const QUESTIONS: { key: Key; label: string; category: Category }[] = [
    { key: 'who', label: 'Who', category: 'suspect' },
    { key: 'how', label: 'How', category: 'weapon' },
    { key: 'where', label: 'Where', category: 'location' },
    { key: 'why', label: 'Why', category: 'motive' },
  ];

  let picks = $state<Record<Key, number | null>>({ who: null, how: null, where: null, why: null });
  let result = $state<Result | null>(null);

  let questions = $derived(QUESTIONS.filter((q) => q.key !== 'why' || game.motiveEnabled));
  const valid = (v: number | null) => (v !== null && v < game.itemCount ? v : null);
  let ready = $derived(questions.every((q) => valid(picks[q.key]) !== null));

  function pick(key: Key, value: string) {
    picks[key] = value === '' ? null : Number(value);
    result = null;
  }

  function accuse() {
    const answer = answers[String(game.problem)];
    if (!answer) {
      result = 'none';
      return;
    }
    const correct = questions.every((q) => {
      const expected = answer[q.key];
      if (expected === undefined) return q.key === 'why';
      return normalize(game.names[q.category][valid(picks[q.key])!]) === normalize(expected);
    });
    result = correct ? 'correct' : 'wrong';
  }

  const MESSAGES: Record<Result, string> = {
    correct: 'Case closed. You got it!',
    wrong: 'Not quite. Back to the grid, detective.',
    none: 'No Solution Found for this problem.',
  };
</script>

<section class="card" aria-labelledby="picker-title">
  <header>
    <h2 id="picker-title" class="card-title">Accusation</h2>
    <Stepper
      label="Problem #"
      value={game.problem}
      min={1}
      onchange={(p) => {
        game.setProblem(p);
        result = null;
      }}
    />
  </header>

  <div class="fields">
    {#each questions as q (q.key)}
      <label class="field">
        <span>{q.label}</span>
        <select value={valid(picks[q.key]) ?? ''} onchange={(e) => pick(q.key, e.currentTarget.value)}>
          <option value="">Choose…</option>
          {#each game.names[q.category] as name, i (i)}
            <option value={i}>{name}</option>
          {/each}
        </select>
      </label>
    {/each}
  </div>

  <div class="submit">
    <button type="button" class="btn prominent" disabled={!ready} onclick={accuse}>Make your accusation</button>
    <p class={['result', result]} aria-live="polite">
      {result ? MESSAGES[result] : ''}
    </p>
  </div>
</section>

<style>
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
  }

  .fields {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .field span {
    margin-left: 12px;
    color: var(--label-2);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  select {
    min-height: 44px;
    padding: 0 36px 0 12px;
    border: none;
    border-radius: var(--radius-control);
    background-color: var(--surface-2);
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M5 6.5 8 3.5l3 3M5 9.5l3 3 3-3' fill='none' stroke='%238e8e93' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 10px center;
    background-size: 16px;
    appearance: none;
    cursor: pointer;
  }

  .submit {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 16px;
    margin-top: 20px;
  }

  .result {
    font-weight: 590;
  }

  .result.correct {
    color: var(--check);
  }

  .result.wrong {
    color: var(--destructive);
  }

  .result.none {
    color: var(--label-2);
  }
</style>
