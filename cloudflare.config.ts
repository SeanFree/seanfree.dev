import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/documents/*', '/images/*'],
    },
    compatibilityDate: '2026-12-20',
    entrypoint: './worker/index.ts',
    env: {
      FILES: bindings.r2({
        dev: {
          remote: true,
        },
        name: 'seanfree-dev',
      }),
    },
    name: 'seanfree-dev',
  },
})
