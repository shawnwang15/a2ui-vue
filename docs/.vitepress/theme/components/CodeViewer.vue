<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useDocsLocale } from '../composables/locale'

const props = defineProps<{
  files: Record<string, string>
}>()

const { copy } = useDocsLocale()
const names = computed(() => Object.keys(props.files).filter((name) => name !== 'note'))
const active = ref(names.value[0] ?? '')
const copied = ref(false)
const current = computed(() => props.files[active.value] ?? '')
watch(names, (list) => {
  if (!list.includes(active.value)) active.value = list[0] ?? ''
})

async function copyCode(): Promise<void> {
  await navigator.clipboard.writeText(current.value)
  copied.value = true
  window.setTimeout(() => {
    copied.value = false
  }, 1200)
}
</script>

<template>
  <div class="docs-code">
    <div class="docs-code__bar">
      <div class="docs-tabs" role="tablist">
        <button
          v-for="name in names"
          :key="name"
          class="docs-tab"
          :class="{ 'is-active': name === active }"
          type="button"
          role="tab"
          :aria-selected="name === active"
          @click="active = name"
        >
          {{ name }}
        </button>
      </div>
      <button class="docs-btn docs-btn--ghost" type="button" @click="copyCode">
        {{ copied ? copy.copied : copy.copy }}
      </button>
    </div>
    <p v-if="files.note" class="docs-note">{{ files.note }}</p>
    <pre class="docs-code__pre"><code>{{ current }}</code></pre>
  </div>
</template>
