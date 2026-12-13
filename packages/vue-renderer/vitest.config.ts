import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

const packageRoot = fileURLToPath(new URL('.', import.meta.url))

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
  test: {
    root: packageRoot,
    environment: 'node',
    setupFiles: [`${packageRoot}test/setup.ts`],
    include: ['test/**/*.test.ts'],
  },
})
