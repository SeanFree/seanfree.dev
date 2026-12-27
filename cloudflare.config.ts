import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*', '/documents/*', '/images/*'],
    },
    compatibilityDate: '2026-12-20',
    domains: ['seanfree.dev'],
    entrypoint: './worker/index.ts',
    env: {
      CONTACT_RATE_LIMIT: bindings.rateLimit({
        namespace: '1001',
        simple: { limit: 5, period: 60 },
      }),
      CONTACT_TO: bindings.secret(),
      EMAIL: bindings.sendEmail({
        allowedSenderAddresses: ['contact@seanfree.dev'],
      }),
      FILES: bindings.r2({
        dev: {
          remote: true,
        },
        name: 'seanfree-dev',
      }),
      TURNSTILE_SECRET_KEY: bindings.secret(),
    },
    name: 'seanfree-dev',
    observability: {
      enabled: true,
    },
    previewUrls: false,
    workersDev: false,
  },
})
