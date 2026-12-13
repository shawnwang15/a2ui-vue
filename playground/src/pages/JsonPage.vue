<script setup lang="ts">
import { ref } from 'vue'
import hello from '../../../packages/vue-renderer/test/fixtures/hello.json'
import { clearSurfaces, load } from '../runtime'

const DEFAULT = JSON.stringify(hello, null, 2)

const source = ref(DEFAULT)
const problem = ref<string>()

function render(): void {
  problem.value = undefined
  let payload: unknown
  try {
    payload = JSON.parse(source.value)
  } catch (error) {
    problem.value = error instanceof Error ? error.message : String(error)
    return
  }
  clearSurfaces()
  load(payload)
}

function reset(): void {
  source.value = DEFAULT
  problem.value = undefined
  clearSurfaces()
}
</script>

<template>
  <div class="page">
    <h1 class="page__title">JSON</h1>
    <p class="page__intro">
      Paste A2UI 1.0 messages and render them. Accepted shapes: one message, an array of messages, or
      <code>{ "messages": [...] }</code>. Messages the renderer rejects are listed under the preview.
    </p>
    <textarea v-model="source" class="page__code" spellcheck="false" aria-label="A2UI messages" />
    <p v-if="problem" class="page__problem" role="alert">{{ problem }}</p>
    <div class="page__actions">
      <button class="button" @click="render">Render</button>
      <button class="button" @click="reset">Reset</button>
    </div>
  </div>
</template>
