<script setup lang="ts">
import { onMounted, ref, shallowRef } from 'vue'
import { useDocsLocale } from '../composables/locale'
import type { officialExamples } from '../examples/official'
import ExampleViewer from './ExampleViewer.vue'

const props = defineProps<{ entry: (typeof officialExamples)[number] }>()
const { copy, locale } = useDocsLocale()
const payload = shallowRef<unknown>()
const failed = ref(false)
async function load() {
  failed.value = false
  try {
    payload.value = await props.entry.load()
  } catch {
    failed.value = true
  }
}
onMounted(load)
</script>

<template>
  <button v-if="failed" type="button" class="docs-btn" @click="load">
    {{ locale === 'zh' ? '加载失败，点击重试' : 'Load failed. Retry' }}
  </button>
  <ExampleViewer v-else-if="payload" name="official" :payload="payload" variant="full" />
  <p v-else role="status">{{ copy.loading }}</p>
</template>
