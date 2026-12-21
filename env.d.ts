/// <reference types="vite/client" />
/// <reference types="vite-plugin-glsl/ext" />
/// <reference types="unplugin-icons/types/vue" />
/// <reference types="cloudflare-turnstile" />

declare const __BUILD_DATE__: string

interface ImportMetaEnv {
  readonly VITE_TURNSTILE_SITE_KEY: string
}

declare module 'virtual:component-meta:*' {
  const api: import('@/types/componentApi').ComponentApi
  export default api
}
