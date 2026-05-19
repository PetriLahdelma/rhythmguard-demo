# rhythmguard-demo

Minimal, copy-paste demo for `stylelint-plugin-rhythmguard`.

This repo proves the full consumer path in under a minute:

1. install
2. configure
3. lint (fail on bad spacing/token usage)
4. autofix
5. lint clean
6. audit remaining design-system drift

## Quickstart

```bash
npm ci
npm run demo:check
npm run demo:autofix
npm run audit
```

## What this demo catches

`styles/demo.css` starts intentionally broken:

- off-scale spacing (`13px`, `18px`, `22px`)
- off-scale transform translate (`translateY(18px)`)
- raw spacing literals where tokens are expected
- PR-ready audit output for CSS design-system drift using Rhythmguard 1.6+

## Config used

`stylelint.config.cjs` enables:

- `rhythmguard/use-scale`
- `rhythmguard/prefer-token`
- `rhythmguard/no-offscale-transform`

with deterministic nearest-scale autofix and explicit `tokenMap` replacements.

## Useful scripts

- `npm run demo:reset` resets `styles/demo.css` from fixture
- `npm run lint` runs stylelint checks
- `npm run lint:fix` applies autofixes
- `npm run lint:report` writes JSON report to `reports/stylelint-report.json`
- `npm run audit` prints a Markdown design-system drift report
- `npm run ci` runs reset -> autofix -> lint clean -> report -> reset (clean working tree)

## Expected fixed result

After `npm run demo:autofix`, `styles/demo.css` converges to tokenized, on-scale spacing:

```css
.card {
  margin: var(--space-3);
  padding: var(--space-4) var(--space-6);
  gap: var(--space-3);
  transform: translateY(var(--space-4)) scale(1);
}

.stack {
  row-gap: var(--space-4);
  padding-inline: var(--space-6);
}
```

## Package links

- Plugin: https://www.npmjs.com/package/stylelint-plugin-rhythmguard
- Source: https://github.com/PetriLahdelma/stylelint-plugin-rhythmguard
- Article: https://dev.to/petrilahdelma/enforcing-your-spacing-standards-with-rhythmguard-a-custom-stylelint-plugin-1ojj
