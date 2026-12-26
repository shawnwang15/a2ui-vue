<script setup lang="ts">
import { computed, defineAsyncComponent, ref, shallowRef, watch } from 'vue'
import { useData } from 'vitepress'
import type { A2uiTheme } from 'a2ui-vue'
import { useDocsLocale } from '../composables/locale'
import { exampleMessages, type ExampleName } from '../examples/builders'
import { vueSources } from '../examples/sources'
import { friendlyError, parseJson } from '../runtime/errors'
import { messageList } from '../runtime/messages'
import { useExampleRuntime } from '../runtime/useExampleRuntime'
import CodeViewer from './CodeViewer.vue'
import DataInspector from './DataInspector.vue'
import EventInspector from './EventInspector.vue'
import MessageInspector from './MessageInspector.vue'
import SurfacePreview from './SurfacePreview.vue'
import '../examples.css'

const JsonEditor = defineAsyncComponent(() => import('./JsonEditor.vue'))
const props = defineProps<{ name: ExampleName | 'official'; variant?: 'guide' | 'full'; payload?: unknown }>()
const { copy, locale, href } = useDocsLocale()
const { isDark } = useData()
const zh = computed(() => locale.value === 'zh')
const full = props.variant === 'full'
const simulate = props.name === 'restaurant' || props.name === 'agent-lab'
const incremental = props.name === 'incremental'
const original = props.name === 'official' ? messageList(props.payload) : exampleMessages(props.name, locale.value)
const editorKey = ref(0)
const active = shallowRef(original)
const step = ref(incremental ? 4 : original.length)
const custom = ref(props.name === 'custom')
const primary = ref('#08745c')
const radius = ref(10)
const mode = ref<'light' | 'dark' | 'auto'>('auto')
const theme = computed<A2uiTheme>(() => ({
  primaryColor: primary.value,
  mode: mode.value === 'auto' ? (isDark.value ? 'dark' : 'light') : mode.value,
  tokens: {
    '--a2ui-border-radius': `${radius.value}px`,
    '--a2ui-button-border-radius': `${radius.value}px`,
    '--a2ui-textfield-border-radius': `${radius.value}px`,
  },
}))
const { client, surfaces, events, data, errors, warnings, incoming, replace, append } = useExampleRuntime(
  locale.value,
  simulate,
)
const initialTab = props.name === 'getting-started' ? 'events' : 'data'
const tab = ref<'messages' | 'data' | 'events' | 'vue'>(initialTab)
const tabs = full ? (['data', 'messages', 'events', 'vue'] as const) : (['data', 'messages', 'events'] as const)
const source = computed(() => JSON.stringify(full ? active.value : incoming.value, null, 2))
const files = computed(() =>
  vueSources(
    active.value.slice(0, step.value),
    theme.value,
    custom.value,
    simulate,
    locale.value,
    props.name === 'coffee' || props.name === 'official',
  ),
)
const problem = ref('')
const kept = ref(false)
const diagnostic = computed(() => errors.value[0] && friendlyError(errors.value[0], copy.value))
const status = ref('')
const scene = props.name === 'agent-lab' ? 'restaurant' : props.name

function reset() {
  active.value = original
  step.value = incremental ? 4 : original.length
  editorKey.value++
  custom.value = props.name === 'custom'
  primary.value = '#08745c'
  radius.value = 10
  mode.value = 'auto'
  problem.value = status.value = ''
  kept.value = false
  tab.value = initialTab
  replace(original.slice(0, step.value), custom.value ? 'vue' : 'official')
}
function runEdited(text: string) {
  const parsed = parseJson(text)
  problem.value = ''
  status.value = ''
  kept.value = true
  if (!parsed.ok) {
    problem.value = parsed.message
    return
  }
  const list = messageList(parsed.value)
  if (!list.length || list.some((m) => !m || typeof m !== 'object' || Array.isArray(m))) {
    problem.value = zh.value
      ? '请输入一条消息或非空消息数组。'
      : 'Enter one message or a non-empty array of messages.'
    return
  }
  if (!replace(list, custom.value ? 'vue' : 'official')) return
  active.value = list
  step.value = list.length
  kept.value = false
  status.value = zh.value ? '已运行' : 'Applied'
}
function changeCatalog(next: boolean) {
  if (next === custom.value) return
  const before = data.value
  if (!replace(active.value, next ? 'vue' : 'official')) return
  custom.value = next
  for (const [surfaceId, value] of Object.entries(before)) {
    if (client.value?.getSurface(surfaceId))
      append({ version: '1.0', updateDataModel: { surfaceId, path: '/', value } })
  }
}
function advance(end: number) {
  append(active.value.slice(step.value, end))
  step.value = end
}
watch(events, (value) => {
  if (value.length && tab.value !== 'vue' && (tab.value !== 'messages' || !full)) tab.value = 'events'
})
reset()
</script>

<template>
  <section class="docs-example vp-raw" :class="{ 'is-full': full }">
    <header class="lab-head">
      <strong>
        <i class="signal" />
        {{ simulate ? (zh ? '本地模拟 Agent' : 'Simulated agent') : copy.preview }}
      </strong>
      <button type="button" @click="reset">
        <span class="material-icons">refresh</span>
        {{ copy.reset }}
      </button>
      <a
        v-if="!full && ['restaurant', 'form', 'theme', 'custom'].includes(scene)"
        :href="href(`/v1/examples/?example=${scene}`)"
      >
        {{ copy.openExample }}
        <span class="material-icons">north_east</span>
      </a>
    </header>
    <div v-if="name === 'custom' || name === 'theme' || incremental" class="lab-controls">
      <template v-if="name === 'custom'">
        <button :aria-pressed="!custom" @click="changeCatalog(false)">{{ copy.official }}</button>
        <button :aria-pressed="custom" @click="changeCatalog(true)">{{ copy.vueComponents }}</button>
      </template>
      <template v-if="name === 'theme'">
        <label>
          {{ copy.primaryColor }}
          <input v-model="primary" type="color" />
        </label>
        <label>
          {{ copy.radius }}
          <input v-model.number="radius" type="range" min="0" max="24" />
          {{ radius }}px
        </label>
        <select v-model="mode" :aria-label="copy.mode">
          <option value="auto">{{ zh ? '跟随文档' : 'Match docs' }}</option>
          <option value="light">{{ copy.light }}</option>
          <option value="dark">{{ copy.dark }}</option>
        </select>
      </template>
      <template v-if="incremental">
        <span>{{ step }} / {{ active.length }}</span>
        <button :disabled="step >= active.length" class="docs-btn" @click="advance(step + 1)">
          {{ copy.nextMessage }}
        </button>
        <button :disabled="step >= active.length" @click="advance(active.length)">{{ copy.playAll }}</button>
      </template>
    </div>
    <div class="lab-body">
      <div class="lab-canvas">
        <SurfacePreview :client="client" :surfaces="surfaces" :theme="theme" />
      </div>
      <div class="lab-tools">
        <nav class="docs-tabs" :aria-label="copy.source">
          <button
            v-for="item in tabs"
            :key="item"
            class="docs-tab"
            :aria-pressed="tab === item"
            @click="tab = item"
          >
            {{ copy[item] }}
            <span v-if="item === 'events' && events.length" class="event-count">{{ events.length }}</span>
          </button>
          <span v-if="tab === 'messages'" role="status">{{ status }}</span>
        </nav>
        <div v-if="problem || diagnostic" class="docs-error" role="alert">
          <strong>{{ problem ? copy.jsonError : diagnostic?.title }}</strong>
          <p>{{ problem || diagnostic?.detail }}</p>
          <p v-if="kept">{{ copy.lastGood }}</p>
          <details v-if="!problem">
            <summary>{{ copy.rawError }}</summary>
            {{ diagnostic?.raw }}
          </details>
        </div>
        <details v-else-if="warnings.length" class="docs-error">
          <summary>{{ zh ? '渲染提示' : 'Renderer notice' }}</summary>
          {{ warnings[0] }}
        </details>
        <div class="lab-scroll" aria-live="polite">
          <div v-if="full" v-show="tab === 'messages'" class="editor-pane">
            <KeepAlive :max="1">
              <JsonEditor
                v-if="tab === 'messages'"
                :key="editorKey"
                :source="source"
                @run="runEdited"
                @input="status = ''"
              />
            </KeepAlive>
          </div>
          <MessageInspector v-else-if="tab === 'messages'" :source="source" />
          <DataInspector v-if="tab === 'data'" :data="data" />
          <EventInspector v-if="tab === 'events'" :events="events" />
          <CodeViewer v-if="tab === 'vue'" :files="files" />
        </div>
      </div>
    </div>
  </section>
</template>
