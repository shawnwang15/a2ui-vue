import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

const packageRoot = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Official basic components are custom elements such as <a2ui-basic-row>.
          isCustomElement: (tag) => tag.startsWith('a2ui-'),
        },
      },
    }),
    dts({ rollupTypes: true, bundledPackages: [] }),
  ],
  build: {
    lib: {
      entry: `${packageRoot}src/index.ts`,
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'mjs' : 'js'}`,
    },
    rolldownOptions: {
      // One copy of web_core must serve the application and this package alike:
      // its instance checks and custom element registrations are global. The
      // pattern covers every entry point (`/v1_0`, `/universal/host`, ...), so a
      // new import can never bundle a second copy.
      external: ['vue', 'zod', '@a2ui/markdown-it', /^@a2ui\/web_core(\/|$)/],
    },
  },
})
