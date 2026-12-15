# ADR-001: Use Vanilla Extract for styles and themes

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

Styles currently use Tailwind v4 and `tailwind-variants`. The styles will move to their own npm package, and that's where the setup starts to hurt:

- **No no-build package.** Tailwind utilities only exist once the consumer's Tailwind build scans their templates. A Tailwind-based package can't ship CSS that just works when imported.
- **Tokens are locked in CSS.** Ramps and themes are written as CSS custom properties for Tailwind's `@theme`. To get DTCG JSON out, `scripts/generate-colors.ts` has to parse CSS with lightningcss. Each new output format means more CSS parsing.
- **Themes have no contract.** Nothing checks that every theme defines every role, or that a component uses a role that exists. A typo in `text-primry-strong` fails silently.
- **Variants are untyped strings.** `tv()` variants are class strings with arbitrary-value escapes like `[--link-fg:var(--color-primary-strong)]` and `data-[active="true"]:…`. They're hard to read and refactor, and nothing type-checks them.
- **Tooling overhead.** Tailwind needs its own Vite, Prettier and Stylelint plugins.

## Decision

Use [Vanilla Extract](https://vanilla-extract.style) for tokens, themes, global styles and component variants.

- **Tokens are plain TS data** (e.g. `src/styles/ramps.ts`), with no Vanilla Extract imports, so Node scripts can load them. They're the single source of truth.
- **Generators read the TS data** to write every other format: DTCG JSON for Figma, and later anything else. No more CSS parsing.
- **`createGlobalThemeContract`** defines the role variables (`contract`) with fixed, unhashed names (`--color-primary-strong`), so consumers can write their own themes. Each theme and mode is a `createGlobalTheme` keyed to `[data-theme=…]`, so the contract type checks that every theme covers every role.
- **`recipe()`** from `@vanilla-extract/recipes` replaces `tv()`. Component state (including Reka UI's `data-state`/`data-*` attributes) is written as plain `selectors`.
- **File layout:** only files that call Vanilla Extract APIs use `.css.ts`. Component styles sit next to the component (`Link/link.css.ts`). Shared styles live in `src/styles/` (`contract.css.ts`, `themes.css.ts`, `global.css.ts`, `utilities.css.ts`).
- **No-build for consumers:** the future package is built ahead of time to plain CSS plus JS class name exports, so apps that import it need no Vanilla Extract plugin.

## Alternatives considered

- **Stay on Tailwind + `tailwind-variants`:** fails the package and multi-format goals above.
- **PandaCSS:** has tokens, semantic tokens, recipes and data-attribute conditions built in. But it relies on a generated `styled-system/` folder, every consumer needs Panda's codegen, and tokens live inside Panda's config shape rather than plain data. Static extraction from `.vue` files also has rough edges. More machinery than this project needs.

## Consequences

- Styles are type-checked end to end: a missing theme role or a wrong token name is a compile error.
- Adding an output format (CSS, DTCG, Figma variables) is a new generator over the same TS data.
- Nothing about the styles is tied to Vue or Reka UI.
- Component styles move out of templates into `.css.ts` files. Utility classes via `@vanilla-extract/sprinkles` are covered in [ADR-002](002-use-sprinkles-for-utilities.md).
- The migration can be incremental: Vanilla Extract and Tailwind can run side by side in Vite until every component is ported, then Tailwind, `tailwind-variants` and their Prettier/Stylelint plugins are removed.
- Publishing the package needs a build step (Vite library mode or the Vanilla Extract esbuild plugin) to compile `.css.ts` ahead of time.
