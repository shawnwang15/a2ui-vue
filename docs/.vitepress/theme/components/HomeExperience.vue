<script setup lang="ts">
import { computed, onUnmounted, ref, shallowRef } from 'vue'
import { useData, withBase } from 'vitepress'
import { A2uiSurface, createA2uiClient, isActionMessage, type A2uiInboundMessage } from 'a2ui-vue'
import { useDocsLocale } from '../composables/locale'
import { seatingMessage } from '../examples/seating'
import JsonView from './JsonView.vue'

const { copy, locale } = useDocsLocale()
const { isDark } = useData()
const zh = computed(() => locale.value === 'zh')
const message = seatingMessage(locale.value)
const tab = ref<'dataModel' | 'action' | 'JSON'>('dataModel')
const model = shallowRef<unknown>(message.createSurface.dataModel)
const action = shallowRef<unknown>()
const copied = ref(false)
const client = createA2uiClient({
  onOutbound(event) {
    if (!isActionMessage(event)) return
    action.value = event.action
    tab.value = 'action'
  },
})
client.processMessages(message as A2uiInboundMessage)
const data = client.getSurface('dinner')!.dataModel
const subscription = data.subscribe('/', () => {
  model.value = { ...(data.get('/') as object) }
  tab.value = 'dataModel'
})
const value = computed(() =>
  tab.value === 'dataModel' ? model.value : tab.value === 'action' ? action.value : message,
)
const note = computed(() => {
  if (tab.value === 'JSON')
    return zh.value ? '这是渲染这张卡片的初始消息。' : 'This is the original message that built the card.'
  if (tab.value === 'action' && action.value)
    return zh.value
      ? 'onOutbound 收到了一次操作，并未实际订位。'
      : 'onOutbound received the action. No reservation was made.'
  return zh.value
    ? '换个座位看数据变化，再点「确认订位」查看事件。'
    : 'Pick a seat to update the data, then reserve to see the action.'
})
function reset() {
  client.processMessages({
    version: '1.0',
    updateDataModel: { surfaceId: 'dinner', path: '/seating', value: ['window'] },
  })
  action.value = undefined
  tab.value = 'dataModel'
}
async function copyValue() {
  await navigator.clipboard.writeText(JSON.stringify(value.value, null, 2))
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1200)
}
onUnmounted(() => {
  subscription.unsubscribe()
  client.dispose()
})
</script>

<template>
  <section class="studio">
    <div class="stage">
      <div class="studio-bar">
        <strong>
          <i class="signal"></i>
          {{ zh ? '实时预览' : 'Live preview' }}
        </strong>
        <button type="button" @click="reset">
          <span class="material-icons">refresh</span>
          {{ copy.reset }}
        </button>
      </div>
      <div class="postcard">
        <img :src="withBase('/lakeside.svg')" width="800" height="280" alt="" />
        <A2uiSurface
          surface-id="dinner"
          :client="client"
          :theme="{ primaryColor: '#08745c', mode: isDark ? 'dark' : 'light' }"
        />
      </div>
    </div>
    <div class="monitor">
      <div class="studio-bar">
        <button
          v-for="name in ['dataModel', 'action', 'JSON'] as const"
          :key="name"
          type="button"
          :aria-pressed="tab === name"
          @click="tab = name"
        >
          {{ name }}
          <i v-if="name === 'action' && action" class="signal"></i>
        </button>
        <button
          class="icon-btn"
          type="button"
          :disabled="!value"
          :title="copied ? copy.copied : copy.copy"
          :aria-label="copy.copy"
          @click="copyValue"
        >
          <span class="material-icons">{{ copied ? 'check' : 'content_copy' }}</span>
        </button>
      </div>
      <JsonView v-if="value" :key="tab" :value="value" lines />
      <p v-else class="waiting">{{ copy.emptyEvents }}</p>
      <div class="prompt" aria-live="polite">
        <span class="material-icons">touch_app</span>
        {{ note }}
      </div>
    </div>
  </section>
</template>
