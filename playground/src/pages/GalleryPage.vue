<script setup lang="ts">
import { computed, ref } from 'vue'
import type { A2uiInboundPayload } from 'a2ui-vue'
import { clearSurfaces, load } from '../runtime'

interface Example {
  readonly title: string
  readonly group: string
  readonly description?: string
  readonly messages: unknown
}

interface OfficialExampleFile {
  readonly name?: string
  readonly description?: string
  readonly messages?: unknown
}

const SCAFFOLD_ORDER = [
  'scaffold-simple-text.json',
  'scaffold-row-layout.json',
  'scaffold-interactive-button.json',
  'scaffold-simple-login-form.json',
  'scaffold-complex-layout.json',
  'scaffold-formatted-text.json',
  'scaffold-incremental.json',
] as const

const officialExamples = import.meta.glob('../../../samples/client/gallery/src/official-v1/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, OfficialExampleFile>
const rendererFixtures = import.meta.glob<A2uiInboundPayload>(
  [
    '../../../packages/vue-renderer/test/fixtures/*.json',
    '!../../../packages/vue-renderer/test/fixtures/mixed-catalog.json',
  ],
  { eager: true, import: 'default' },
)
const agentExamples = import.meta.glob<A2uiInboundPayload>(
  '../../../samples/agent/restaurant_finder/examples/1.0/*.json',
  { eager: true, import: 'default' },
)

function fileName(modulePath: string): string {
  return modulePath.substring(modulePath.lastIndexOf('/') + 1)
}

function officialRank(file: string): number {
  const index = SCAFFOLD_ORDER.indexOf(file as (typeof SCAFFOLD_ORDER)[number])
  return index === -1 ? SCAFFOLD_ORDER.length : index
}

function toOfficialExamples(): Example[] {
  return Object.entries(officialExamples)
    .map(([modulePath, data]) => {
      const file = fileName(modulePath)
      return {
        file,
        title: data.name?.trim() || file.replace(/\.json$/, ''),
        description: data.description,
        group: file.startsWith('scaffold-') ? 'Official Scaffolds' : 'Official Gallery v1.0',
        messages: data,
      }
    })
    .sort((left, right) => {
      if (left.group !== right.group) {
        return left.group === 'Official Scaffolds' ? -1 : 1
      }
      const rank = officialRank(left.file) - officialRank(right.file)
      return rank !== 0 ? rank : left.file.localeCompare(right.file)
    })
    .map(({ title, description, group, messages }) => ({ title, description, group, messages }))
}

function toExamples(group: string, modules: Record<string, A2uiInboundPayload>): Example[] {
  return Object.entries(modules)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([path, messages]) => ({
      group,
      title: path.substring(path.lastIndexOf('/') + 1).replace(/\.json$/, ''),
      messages,
    }))
}

const examples = computed<Example[]>(() => [
  ...toOfficialExamples(),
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
      Official A2UI 1.0 Basic Catalog examples, plus local fixtures. Rendered by the catalogs chosen on the Catalogs
      page. Interact in the preview; what the renderer sends back appears in the log.
    </p>
    <p v-if="selected?.description" class="page__intro">{{ selected.title }}: {{ selected.description }}</p>
    <section v-for="[group, list] in groups" :key="group" class="page__section">
      <h2 class="page__heading">{{ group }}</h2>
      <ul class="list">
        <li v-for="example in list" :key="`${example.group}/${example.title}`">
          <button class="list__item" :class="{ 'list__item--active': selected === example }" @click="open(example)">
            {{ example.title }}
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>
