import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { createA2ui } from 'a2ui-vue'
import './custom.css'
import Demo from 'vitepress-theme-demoblock/dist/client/components/Demo.vue'
import DemoBlock from 'vitepress-theme-demoblock/dist/client/components/DemoBlock.vue'
import 'vitepress-theme-demoblock/dist/theme/styles/index.css'
import LiveDemo from './components/LiveDemo.vue'
import { record } from './outbound'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {}),
  enhanceApp({ app }) {
    app.component('Demo', Demo)
    app.component('DemoBlock', DemoBlock)
    app.component('LiveDemo', LiveDemo)
    // One runtime for every embedded demo; what the renderer sends back goes to the demos' logs.
    app.use(createA2ui({ onOutbound: record }))
  },
} satisfies Theme
