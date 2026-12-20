import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'
import icons from 'unplugin-icons/vite'
import { defineConfig } from 'vite'
import glsl from 'vite-plugin-glsl'
import vueDevTools from 'vite-plugin-vue-devtools'
import svg from 'vite-svg-loader'

import { componentMeta } from './plugins/componentMeta'

export default defineConfig({
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toLocaleDateString()),
  },
  optimizeDeps: {
    include: ['simplex-noise'],
  },
  plugins: [
    componentMeta(),
    vue(),
    glsl(),
    svg(),
    icons({
      compiler: 'vue3',
      customCollections: {
        app: FileSystemIconLoader('./src/assets/icons'),
      },
    }),
    tailwindcss(),
    vueDevTools(),
    cloudflare(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@root': fileURLToPath(new URL('./', import.meta.url)),
    },
  },
})
