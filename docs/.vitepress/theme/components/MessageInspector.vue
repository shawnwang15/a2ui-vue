<script setup lang="ts">
import { ref } from 'vue'
import { useDocsLocale } from '../composables/locale'
import JsonView from './JsonView.vue'

const props = defineProps<{ source: string; editable?: boolean }>()
const emit = defineEmits<{ run: [text: string]; input: [] }>()
const { copy } = useDocsLocale()
const draft = ref(props.source)
const copied = ref(false)
async function copyCode() {
  await navigator.clipboard.writeText(props.editable ? draft.value : props.source)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1200)
}
function format() {
  try {
    draft.value = JSON.stringify(JSON.parse(draft.value), null, 2)
  } catch {
    emit('run', draft.value)
  }
}
</script>
<template>
  <div class="docs-inspector__bar">
    <button @click="copyCode">{{ copied ? copy.copied : copy.copy }}</button>
    <button v-if="editable" @click="format">{{ copy.format }}</button>
    <button v-if="editable" class="docs-btn" @click="emit('run', draft)">
      <span class="material-icons">play_arrow</span>
      {{ copy.run }}
    </button>
  </div>
  <textarea
    v-if="editable"
    v-model="draft"
    class="docs-inspector__editor"
    spellcheck="false"
    :aria-label="copy.messages"
    @input="emit('input')"
    @keydown.ctrl.enter="emit('run', draft)"
  />
  <JsonView v-else :value="JSON.parse(source)" />
</template>
