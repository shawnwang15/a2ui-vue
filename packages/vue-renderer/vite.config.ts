import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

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
    dts({
      tsconfigPath: fileURLToPath(new URL('./tsconfig.json', import.meta.url)),
      outDirs: { dir: 'dist', moduleFormat: 'esm' },
      cleanVueFileName: true,
    }),
  ],
  build: {
    sourcemap: true,
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'index.mjs',
    },
    rolldownOptions: {
      // One copy of web_core must serve the application and this package alike:
      // its instance checks and custom element registrations are global. The
      // patterns cover every entry point (`/v1_0`, `/universal/host`, ...), so
      // a new import can never bundle a second copy.
      external: [
        /^vue(\/|$)/,
        /^@a2ui\/markdown-it(\/|$)/,
        /^@a2ui\/web_core(\/|$)/,
      ],
    },
  },
})
