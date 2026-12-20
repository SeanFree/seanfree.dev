import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import glsl from 'vite-plugin-glsl'
import svg from 'vite-svg-loader'
import tailwindcss from '@tailwindcss/vite'
import icons from 'unplugin-icons/vite'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'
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
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@root': fileURLToPath(new URL('./', import.meta.url)),
    },
  },
})
