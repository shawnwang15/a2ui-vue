import type { Theme } from 'vitepress'
import { defineAsyncComponent } from 'vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import '@fontsource-variable/manrope'
import '@fontsource-variable/source-sans-3'
import '@fontsource-variable/jetbrains-mono'
import 'material-icons/iconfont/filled.css'
import './custom.css'
import Layout from './Layout.vue'
import HomePage from './components/HomePage.vue'
import PackageInstall from './components/PackageInstall.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
    app.component(
      'ExampleViewer',
      defineAsyncComponent(() => import('./components/ExampleViewer.vue')),
    )
    app.component(
      'ExamplesPage',
      defineAsyncComponent(() => import('./components/ExamplesPage.vue')),
    )
    app.component('PackageInstall', PackageInstall)
  },
} satisfies Theme
