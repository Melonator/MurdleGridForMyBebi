<script lang="ts">
  interface Props {
    label: string;
    checked: boolean;
    onchange: (checked: boolean) => void;
  }

  let { label, checked, onchange }: Props = $props();
  const id = $props.id();
</script>

<div class="row">
  <span id="{id}-label">{label}</span>
  <button type="button" role="switch" aria-checked={checked} aria-labelledby="{id}-label" onclick={() => onchange(!checked)}>
    <span class="thumb"></span>
  </button>
</div>

<style>
  .row {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  button {
    position: relative;
    flex: none;
    width: 51px;
    height: 31px;
    padding: 0;
    border: none;
    border-radius: 999px;
    background: var(--fill-strong);
    transition: background-color 0.2s ease;
  }

  button[aria-checked='true'] {
    background: var(--check);
  }

  .thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 27px;
    height: 27px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
    transition: transform 0.2s cubic-bezier(0.3, 0.7, 0.4, 1);
  }

  button[aria-checked='true'] .thumb {
    transform: translateX(20px);
  }
</style>
