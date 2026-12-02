# Lylflow integration fixture

This small project exercises requirement delivery, independent checks and project Wiki recall.

Production functions live in `src/`, and matching unit tests live in `test/`. Use ESM named exports, two-space indentation, single quotes and no semicolons. Keep one counter module and extend its existing tests for related functions.

Run `npm run build` and `npm test` with Node 24 or later. No dependency installation is required.

## Behavior

`increment(value, step = 1)` returns `value + step`. Omitting `step` defaults to `1`, so `increment(value)` still returns `value + 1`. Positive, zero and negative steps are supported and are added as-is.

```js
increment(1) // 2
increment(1, 3) // 4
increment(5, 0) // 5
increment(5, -2) // 3
```
