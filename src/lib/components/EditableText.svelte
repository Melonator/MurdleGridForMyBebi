<script lang="ts">
  interface Props {
    value: string;
    label: string;
    onsave: (value: string) => void;
    vertical?: boolean;
  }

  let { value, label, onsave, vertical = false }: Props = $props();

  let editing = $state(false);
  let draft = $state('');

  function start() {
    draft = value;
    editing = true;
  }

  function commit() {
    if (!editing) return;
    editing = false;
    if (draft !== value) onsave(draft);
  }

  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault();
      commit();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      editing = false;
    }
  }

  function focusOnMount(node: HTMLInputElement) {
    node.focus();
    node.select();
  }
</script>

<span class={['editable', { vertical }]}>
  <button type="button" class="text" onclick={start} title="Click to rename" aria-label="{label}: {value}. Rename">
    {value}
  </button>
  {#if editing}
    <input
      class="input"
      type="text"
      maxlength="40"
      aria-label={label}
      bind:value={draft}
      onblur={commit}
      {onkeydown}
      {@attach focusOnMount}
    />
  {/if}
</span>

<style>
  .editable {
    position: relative;
    display: flex;
    min-width: 0;
    height: 100%;
  }

  .text {
    flex: 1;
    min-width: 0;
    padding: 0 var(--text-pad, 6px);
    border: none;
    border-radius: 6px;
    background: transparent;
    text-align: inherit;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: background-color 0.15s ease;
  }

  .text:hover {
    background: var(--fill);
  }

  .vertical .text {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    padding: var(--text-pad, 6px) 0;
    text-align: start;
  }

  .input {
    position: absolute;
    inset: 0;
    z-index: 2;
    width: 100%;
    min-width: 9rem;
    padding: 0 8px;
    border: 1px solid var(--accent);
    border-radius: 8px;
    background: var(--surface);
    box-shadow: var(--focus);
    outline: none;
  }

  .vertical .input {
    inset: auto auto 0 0;
    height: 32px;
    width: 10rem;
  }
</style>
