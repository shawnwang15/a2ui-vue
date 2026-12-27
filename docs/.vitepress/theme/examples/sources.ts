import type { A2uiTheme } from 'a2ui-vue'
import button from '../custom/VueButton.vue?raw'
import field from '../custom/VueTextField.vue?raw'
import catalog from '../runtime/catalogs.ts?raw'
import type { DocsLocale } from '../i18n/messages'

export function vueSources(
  messages: unknown[],
  theme: A2uiTheme,
  custom: boolean,
  simulate: boolean,
  locale: DocsLocale,
  icons: boolean,
) {
  const files: Record<string, string> = {
    'App.vue': `<script setup lang="ts">
import { onUnmounted, shallowRef } from 'vue'
import { A2uiSurface, createA2uiClient, type A2uiInboundPayload, type A2uiOutboundMessage } from 'a2ui-vue'
${icons ? "import 'material-icons/iconfont/filled.css'\n" : ''}import messages from './messages.json'
${custom ? "import { vueCatalog } from './catalog'\n" : ''}
const last = shallowRef<A2uiOutboundMessage>()
const client = createA2uiClient({
  ${custom ? 'catalogs: [vueCatalog],\n  ' : ''}onOutbound(message) { last.value = message },
})
const theme = ${JSON.stringify(theme, null, 2)} as const
client.processMessages(messages as A2uiInboundPayload)
const surfaces = [...client.getSurfaces().keys()]
onUnmounted(() => client.dispose())
</script>

<template>
  <A2uiSurface v-for="id in surfaces" :key="id" :client="client" :surface-id="id" :theme="theme" />
  <pre v-if="last">{{ last }}</pre>
</template>`,
    'messages.json': JSON.stringify(messages, null, 2),
  }
  if (custom) {
    files['catalog.ts'] = catalog.split('../custom/').join('./')
    files['VueButton.vue'] = button
    files['VueTextField.vue'] = field
  }
  if (simulate)
    files.note =
      locale === 'zh'
        ? '代码展示初始界面和事件。后续的本地模拟回复见「连接 Agent」。'
        : 'This renders the initial UI and logs events. See Connecting an agent for the simulated replies.'
  if (icons)
    files.note =
      locale === 'zh'
        ? '示例使用图标字体，请先安装 material-icons。'
        : 'Install material-icons for the icon font used here.'
  return files
}
