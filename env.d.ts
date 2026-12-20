/// <reference types="vite/client" />
/// <reference types="vite-plugin-glsl/ext" />
/// <reference types="unplugin-icons/types/vue" />

declare const __BUILD_DATE__: string

declare module 'virtual:component-meta:*' {
  const api: import('@/types/componentApi').ComponentApi
  export default api
}
