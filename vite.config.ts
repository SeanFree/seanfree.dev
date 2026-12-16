import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import glsl from 'vite-plugin-glsl'
import svg from 'vite-svg-loader'
import tailwindcss from '@tailwindcss/vite'
import icons from 'unplugin-icons/vite'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'

export default defineConfig({
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toLocaleDateString()),
  },
  plugins: [
    vue(),
    glsl(),
    svg(),
    icons({ compiler: 'vue3' }),
    tailwindcss(),
    vanillaExtractPlugin({
      identifiers: ({ debugId, hash }) =>
        `cui-${(debugId ?? hash).replace(/\./g, 'p').replace(/[^\w-]/g, '_')}`,
    }),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@root': fileURLToPath(new URL('./', import.meta.url)),
    },
  },
})
