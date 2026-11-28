# Murdle Grid

A client-side logic grid for solving Murdle-style mysteries. Svelte 5 + Vite, no backend.

```sh
npm install
npm run dev      # local dev server
npm run check    # svelte-check + tsc
npm run build    # static build in dist/, served from /BebiMurdle/ (GitHub Pages)
```

## Answers

Solutions live in `src/data/answers.json`, keyed by problem number. Values are item names as typed
in the app; matching ignores case and extra spaces. `why` is optional and only checked when the
Motive category is on.

```json
{
  "1": { "who": "Suspect 2", "how": "Weapon 1", "where": "Library", "why": "Motive 3" }
}
```

A problem number that isn't in the file shows "No Solution Found". Rebuild after editing it.

## Where things are

- `src/lib/game/` — cell states, hardcoded 3/4-category layouts, pure grid logic, and the store
  (all app state, undo stack, and localStorage persistence under `bebimurdle:v1`).
- `src/lib/components/` — `GameItems`, `Grid` → `SubGrid` → `Cell`, `AxisLabels`, `BackButton`,
  `ResetButton`, `Picker`, and small controls.
