<script lang="ts">
  interface Props {
    label: string;
    value: number;
    min: number;
    max?: number;
    onchange: (value: number) => void;
  }

  let { label, value, min, max = Infinity, onchange }: Props = $props();
</script>

<div class="stepper" role="group" aria-label={label}>
  <span class="label" aria-hidden="true">{label}</span>
  <span class="value" aria-live="polite">{value}</span>
  <span class="buttons">
    <button type="button" aria-label="Decrease {label}" disabled={value <= min} onclick={() => onchange(value - 1)}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" /></svg>
    </button>
    <span class="divider" aria-hidden="true"></span>
    <button type="button" aria-label="Increase {label}" disabled={value >= max} onclick={() => onchange(value + 1)}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10" /></svg>
    </button>
  </span>
</div>

<style>
  .stepper {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .label {
    color: var(--label);
  }

  .value {
    min-width: 1.5ch;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    text-align: center;
  }

  .buttons {
    display: inline-flex;
    align-items: center;
    height: 36px;
    border-radius: 9px;
    background: var(--fill);
    overflow: hidden;
  }

  button {
    display: grid;
    place-items: center;
    width: 46px;
    height: 100%;
    border: none;
    background: transparent;
  }

  button:hover:not(:disabled) {
    background: var(--fill);
  }

  button:disabled {
    opacity: 0.3;
  }

  .divider {
    width: 1px;
    height: 18px;
    background: var(--separator);
  }

  svg {
    width: 15px;
    height: 15px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
  }
</style>
