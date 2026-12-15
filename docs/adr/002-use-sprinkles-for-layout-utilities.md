# ADR-002: Use sprinkles for layout utilities

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

[ADR-001](001-use-vanilla-extract.md) moved styles to Vanilla Extract and left utility classes as a later decision.

A scan of current Tailwind usage shows two kinds of utilities:

- **Layout and spacing:** flex, grid, alignment, gap, padding, sizing, and `md:` for responsive layout. Used across pages and wrapper elements, often where a named style would be overkill.
- **Color and state:** `bg-*`, `text-*`, `hover:`, `active:`, `data-*` attribute variants, opacity modifiers. Almost all inside components and `tv()` calls.

Without utilities, every layout-only wrapper needs its own named `style()`, which is tedious for one-off layout.

## Decision

Use [`@vanilla-extract/sprinkles`](https://vanilla-extract.style/documentation/packages/sprinkles/) for **layout utilities only**.

- **Properties:** `display`, flex and grid basics (direction, wrap, alignment, justify, grid columns and column span), `gap`, and padding (all sides, inline, block).
- **Values:** spacing comes from the `gutter` values in the theme contract (3–5 steps), not a free numeric scale.
- **Conditions:** a mobile default plus `md` and `lg`, built from the breakpoint constants.
- **Shorthands:** short names such as `p`, `px`, `py` for convenience.
- **Color and state stay in recipes.** No color, hover, active or `data-*` utilities in sprinkles.

Usage:

```vue
<div :class="sprinkles({ display: 'flex', gap: 'sm', px: { mobile: 'sm', md: 'md' } })" />
```

## Alternatives considered

- **No utilities, named styles only:** leanest output, but every layout wrapper needs a `.css.ts` entry.
- **UnoCSS for utilities:** generates only the classes used, but adds a second styling system and config alongside Vanilla Extract.
- **Hand-built utility classes (`globalStyle` loop):** readable class names, but conditions and composition would need to be rebuilt by hand, and there would be no typed API.
- **Utilities for color and state too:** the number of classes multiplies by roles × steps × variants. Recipes already cover this.

## Consequences

- Layout is typed: invalid properties, values or breakpoints are compile errors.
- Sprinkles generates every defined class up front, and Vanilla Extract has no way to remove unused CSS. PurgeCSS can't help because class names are hashed and looked up at runtime. Output size is controlled by keeping properties × values × conditions small. Adding to the set should be a deliberate choice.
- Spacing is consolidated from about 10 steps to the `gutter` values, so some existing spacing will shift.
- Sprinkles calls resolve class names at runtime through a small lookup function.
- In the future package, sprinkles ships as its own entry point so consumers can leave it out.
