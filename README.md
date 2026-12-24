<div align="center">
  <img src="public/favicon.svg" alt="Sean Free logo" width="120" height="120" />

  <h1>seanfree.dev</h1>

  <p>
    Portfolio, résumé, and creative coding playground, built on a custom
    acid brutalist design system.
  </p>

  <p><a href="https://seanfree.dev">seanfree.dev</a></p>
</div>

## Stack

- **App:** [Vue 3](https://vuejs.org), [Vue Router](https://router.vuejs.org), [VueUse](https://vueuse.org), TypeScript, [Vite](https://vite.dev)
- **UI:** [Reka UI](https://reka-ui.com) primitives, [Tailwind CSS v4](https://tailwindcss.com), [Tailwind Variants](https://www.tailwind-variants.org)
- **Graphics:** WebGL/GLSL shaders, and canvas animations rendered in web workers
- **Hosting:** [Cloudflare Workers](https://developers.cloudflare.com/workers/) with static assets, R2, Email Service, and Turnstile

## Getting started

Requires Node 22.19 or later and [pnpm](https://pnpm.io).

1. Install dependencies:

   ```sh
   pnpm install
   ```

2. Copy the Worker secrets template:

   ```sh
   cp .dev.vars.example .dev.vars
   ```

3. Create `.env.development` with Cloudflare's always-passing Turnstile test key:

   ```sh
   VITE_TURNSTILE_SITE_KEY="1x00000000000000000000AA"
   ```

4. Sign in to Cloudflare. The dev server reads files from the remote R2 bucket, so this needs access to the account that owns it:

   ```sh
   pnpm exec cf auth login
   ```

5. Start the dev server at <http://localhost:5173>:

   ```sh
   pnpm dev
   ```

## Scripts

| Command           | Description                                             |
| ----------------- | ------------------------------------------------------- |
| `pnpm dev`        | Start the dev server, including the Worker              |
| `pnpm build`      | Type-check and build for production                     |
| `pnpm preview`    | Preview the production build locally                    |
| `pnpm type-check` | Generate the Worker types, then type-check the project  |
| `pnpm lint`       | Run oxlint, ESLint, and Stylelint, fixing what they can |
| `pnpm format`     | Format `src/` with Prettier                             |
| `pnpm run deploy` | Build and deploy (see [Deployment](#deployment))        |

## Project structure

```
├── plugins/           Vite plugin that extracts component API metadata
├── public/            Static files and response headers (_headers)
├── src/
│   ├── animation/     WebGL and canvas helpers, animation web workers
│   ├── components/
│   │   ├── app/       Shared, site-specific components
│   │   └── ui/        Design system components
│   ├── composables/
│   ├── pages/         Route pages and the components only they use
│   ├── router/
│   ├── shaders/       GLSL sources
│   └── styles/        Themes, typography, patterns, and utilities
├── worker/            Cloudflare Worker: contact form and R2 files
└── cloudflare.config.ts
```

## Design system

The components in `src/components/ui` are documented live at [`/design`](https://seanfree.dev/design). Each one has its own folder:

| File                | Purpose                                            |
| ------------------- | -------------------------------------------------- |
| `Name.vue`          | The component                                      |
| `name.styles.ts`    | Its Tailwind Variants styles                       |
| `name.specimen.vue` | Its interactive docs page, with controls for props |

To document a component, add a `*.specimen.vue` file to its folder. The route is created automatically, and `virtual:component-meta:./Name.vue` supplies its props, events, and slots from the component's types.

There are three themes, `acid`, `thermite`, and `voltage`, each with a light and dark mode. They are defined in `src/styles/color`.

## Worker

The Worker handles these paths. Everything else is served as a static asset, with unknown paths falling back to the single-page app.

| Path                        | Purpose                                    |
| --------------------------- | ------------------------------------------ |
| `POST /api/contact`         | Validates and emails contact form messages |
| `/documents/*`, `/images/*` | Serves files from the R2 bucket            |

Contact form submissions are rate limited by IP address and checked with a honeypot field and Turnstile before anything is sent.

## Environment variables

| Name                      | Used by | Local file         | Production file        |
| ------------------------- | ------- | ------------------ | ---------------------- |
| `VITE_TURNSTILE_SITE_KEY` | Build   | `.env.development` | `.env.production`      |
| `TURNSTILE_SECRET_KEY`    | Worker  | `.dev.vars`        | `.dev.vars.production` |
| `CONTACT_TO`              | Worker  | `.dev.vars`        | `.dev.vars.production` |

All four files are gitignored. The site key is public and is included in the built app; the other two are secrets.

## Deployment

With both production files in place, build and deploy the Worker along with its secrets:

```sh
pnpm run deploy
```

Bindings, rate limits, and routing are configured in [`cloudflare.config.ts`](cloudflare.config.ts).
