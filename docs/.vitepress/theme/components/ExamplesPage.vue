<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useDocsLocale } from '../composables/locale'
import { CORE_EXAMPLES, exampleTitle, exampleLead } from '../examples/registry'
import { officialExamples } from '../examples/official'
import type { ExampleName } from '../examples/builders'
import ExampleViewer from './ExampleViewer.vue'
import OfficialExample from './OfficialExample.vue'
import '../examples.css'

const { copy, locale } = useDocsLocale()
const selected = ref<ExampleName>('restaurant')
const officialId = ref('')
const activeGroup = ref<'curated' | 'official'>('curated')
const query = ref('')
const current = computed(() => officialExamples.find((item) => item.id === officialId.value))
const filteredOfficial = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  return keyword
    ? officialExamples.filter((item) => item.id.toLowerCase().includes(keyword))
    : officialExamples
})
const icons = ['restaurant', 'local_cafe', 'fact_check', 'layers', 'widgets', 'palette']
const zh = computed(() => locale.value === 'zh')
function select(id: string, update = true) {
  const example = CORE_EXAMPLES.find((name) => name === id)
  if (example) {
    selected.value = example
    officialId.value = ''
    activeGroup.value = 'curated'
  } else if (officialExamples.some((item) => item.id === id)) {
    officialId.value = id
    activeGroup.value = 'official'
  } else {
    selected.value = 'restaurant'
    officialId.value = ''
    activeGroup.value = 'curated'
  }
  if (update) {
    const url = new URL(location.href)
    url.searchParams.set('example', officialId.value || selected.value)
    history.replaceState(history.state, '', url)
  }
}
function onTabKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    const next = activeGroup.value === 'curated' ? 'official' : 'curated'
    activeGroup.value = next
    document.getElementById(`gallery-tab-${next}`)?.focus()
  }
}
onMounted(() => select(new URLSearchParams(location.search).get('example') ?? 'restaurant', false))
</script>

<template>
  <main class="docs-examples">
    <nav class="gallery-nav" :aria-label="copy.chooseExample">
      <div class="gallery-switch" role="tablist" :aria-label="copy.chooseExample" @keydown="onTabKeydown">
        <button
          id="gallery-tab-curated"
          type="button"
          role="tab"
          :tabindex="activeGroup === 'curated' ? 0 : -1"
          :aria-selected="activeGroup === 'curated'"
          aria-controls="gallery-panel-curated"
          @click="activeGroup = 'curated'"
        >
          {{ copy.examplesTitle }}
        </button>
        <button
          id="gallery-tab-official"
          type="button"
          role="tab"
          :tabindex="activeGroup === 'official' ? 0 : -1"
          :aria-selected="activeGroup === 'official'"
          aria-controls="gallery-panel-official"
          @click="activeGroup = 'official'"
        >
          {{ zh ? '官方原始' : 'Originals' }}
        </button>
      </div>
      <div
        v-show="activeGroup === 'curated'"
        id="gallery-panel-curated"
        class="scenes"
        role="tabpanel"
        aria-labelledby="gallery-tab-curated"
      >
        <button
          v-for="(name, i) in CORE_EXAMPLES"
          :key="name"
          type="button"
          :aria-pressed="!current && selected === name"
          @click="select(name)"
        >
          <span class="material-icons" aria-hidden="true">{{ icons[i] }}</span>
          {{ exampleTitle(name, copy) }}
        </button>
      </div>
      <div
        v-show="activeGroup === 'official'"
        id="gallery-panel-official"
        class="official-panel"
        role="tabpanel"
        aria-labelledby="gallery-tab-official"
      >
        <label class="official-search">
          <span class="material-icons" aria-hidden="true">search</span>
          <input
            v-model="query"
            type="search"
            :placeholder="zh ? '搜索示例名称…' : 'Filter examples…'"
            :aria-label="zh ? '搜索官方原始示例' : 'Filter official examples'"
          />
        </label>
        <div v-if="filteredOfficial.length" class="scenes official-list">
          <button
            v-for="item in filteredOfficial"
            :key="item.id"
            type="button"
            :aria-pressed="current?.id === item.id"
            @click="select(item.id)"
          >
            {{ item.id }}
          </button>
        </div>
        <p v-else class="official-empty" role="status">
          {{ zh ? '没有匹配的示例' : 'No matching examples' }}
        </p>
      </div>
    </nav>
    <section class="gallery-stage">
      <h1>{{ current?.id || exampleTitle(selected, copy) }}</h1>
      <p>
        {{
          current
            ? zh
              ? '官方 Basic Catalog 原始消息，保留英文内容与外部资源。'
              : 'Original Basic Catalog data, including external media.'
            : exampleLead(selected, copy)
        }}
      </p>
      <ClientOnly>
        <OfficialExample v-if="current" :key="current.id" :entry="current" />
        <ExampleViewer v-else :key="selected + locale" :name="selected" variant="full" />
      </ClientOnly>
    </section>
  </main>
</template>
