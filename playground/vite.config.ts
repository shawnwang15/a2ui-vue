import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// The playground runs the library from source, so it needs no build first.
const libraryEntry = fileURLToPath(new URL('../packages/vue-renderer/src/index.ts', import.meta.url))

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('a2ui-'),
        },
      },
    }),
  ],
  resolve: {
    alias: { 'a2ui-vue': libraryEntry },
  },
  server: {
    port: 5174,
  },
})
