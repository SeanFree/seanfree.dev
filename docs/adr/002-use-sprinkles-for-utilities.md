# ADR-002: Use sprinkles for utility classes

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

[ADR-001](001-use-vanilla-extract.md) moved styles to Vanilla Extract. Utility classes are still wanted for convenience: setting layout, spacing, colors and borders directly in templates without a named style for every element.

## Decision

Use [`@vanilla-extract/sprinkles`](https://vanilla-extract.style/documentation/packages/sprinkles/) for utility classes, split into separate `defineProperties` groups so only layout pays for responsive conditions.

**Layout** (conditions: mobile default, `md`, `lg`, from the breakpoint constants)

- `display`, flex and grid basics (direction, wrap, alignment, justify, grid columns and column span), `gap`, and padding (all sides, inline, block).
- Spacing values come from the `gutter` values in the theme contract, not a free numeric scale.
- Shorthands such as `p`, `px`, `py`.

**Color** (no conditions)

- `color`, `backgroundColor` (`bg`) and `borderColor`, each accepting every color in the contract's `color` block.

**Borders** (no conditions)

- `borderStyle` (`solid`, `dashed`).
- `borderWidth` and per-side widths from a fixed set (`0`, `thin` 1px, `thick` 2px).
- One `borderColor` for all sides. A single-side border is a per-side width plus `borderColor`, so color isn't generated per side.

**Not utilities**

- `hover`, `active` and `data-*` attribute states stay in recipes. As sprinkles conditions they would multiply every class.
- Radius: corners are only square or fully round, so recipes use `0` or `9999px` directly.

Usage:

```vue
<div :class="sprinkles({ display: 'flex', gap: 'sm', px: { mobile: 'sm', md: 'md' }, bg: 'neutral-softer' })" />
```

## Alternatives considered

- **No utilities, named styles only:** leanest output, but every one-off element needs a `.css.ts` entry.
- **UnoCSS for utilities:** generates only the classes used, but adds a second styling system and config alongside Vanilla Extract.
- **Hand-built utility classes (`globalStyle` loop):** readable class names, but conditions and composition would need to be rebuilt by hand, and there would be no typed API.

## Consequences

- Utilities are typed: invalid properties, values, colors or breakpoints are compile errors.
- Sprinkles generates every defined class up front, and nothing removes unused ones. PurgeCSS can't help, in this app or for package consumers, because the sprinkles runtime ships a lookup table containing every class name. Output size is controlled by what's defined: color utilities are about 58 colors × 3 properties, with no conditions. Adding properties or conditions should be a deliberate choice.
- Sprinkles calls resolve class names at runtime through a small lookup function. Vanilla Extract's "zero-runtime" applies to CSS generation, not to this.
- Spacing is consolidated from about 10 steps to the `gutter` values, so some existing spacing will shift.
- In the future package, sprinkles ships as its own entry point so consumers can leave it out.
