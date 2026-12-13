<script setup lang="ts">
import { computed, ref } from 'vue'
import { clearSurfaces, load } from '../runtime'

interface Example {
  readonly title: string
  readonly group: string
  readonly messages: unknown
}

const rendererFixtures = import.meta.glob('../../../packages/vue-renderer/test/fixtures/*.json', {
  import: 'default',
})
const agentExamples = import.meta.glob('../../../samples/agent/restaurant_finder/examples/1.0/*.json', {
  import: 'default',
})

function toExamples(group: string, modules: Record<string, unknown>): Example[] {
  return Object.entries(modules)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([path, messages]) => ({
      group,
      title: path.substring(path.lastIndexOf('/') + 1).replace(/\.json$/, ''),
      messages,
    }))
}

const examples = computed<Example[]>(() => [
  ...toExamples('Renderer fixtures', rendererFixtures),
  ...toExamples('Restaurant finder agent', agentExamples),
])

const groups = computed(() => {
  const byGroup = new Map<string, Example[]>()
  for (const example of examples.value) {
    byGroup.set(example.group, [...(byGroup.get(example.group) ?? []), example])
  }
  return [...byGroup.entries()]
})

const selected = ref<Example>()

function open(example: Example): void {
  selected.value = example
  clearSurfaces()
  load(example.messages)
}
</script>

<template>
  <div class="page">
    <h1 class="page__title">Gallery</h1>
    <p class="page__intro">
      Static A2UI 1.0 messages, rendered by the catalogs chosen on the Catalogs page. Interact in the preview; what the
      renderer sends back appears in the log.
    </p>
    <section v-for="[group, list] in groups" :key="group" class="page__section">
      <h2 class="page__heading">{{ group }}</h2>
      <ul class="list">
        <li v-for="example in list" :key="example.title">
          <button class="list__item" :class="{ 'list__item--active': selected === example }" @click="open(example)">
            {{ example.title }}
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>
