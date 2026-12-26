<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import { A2uiSurface, useA2ui, type A2uiInboundPayload, type RendererErrorMessage } from 'a2ui-vue'
import { EXAMPLES, type Example } from './examples'
import { outbound } from './log'

const { client, surfaces } = useA2ui()

const selected = ref<Example>(EXAMPLES[0])
const rejected = shallowRef<readonly RendererErrorMessage[]>([])
const showSource = ref(false)

const groups = computed(() => {
  const byGroup = new Map<string, Example[]>()
  for (const example of EXAMPLES) {
    byGroup.set(example.group, [...(byGroup.get(example.group) ?? []), example])
  }
  return [...byGroup.entries()]
})

const source = computed(() => JSON.stringify(selected.value.messages, null, 2))

function open(example: Example): void {
  selected.value = example
  client.clearSurfaces()
  rejected.value = client.processMessages(example.messages as A2uiInboundPayload)
}

open(EXAMPLES[0])
</script>

<template>
  <div class="gallery">
    <aside class="gallery__nav">
      <h1 class="gallery__title">A2UI Gallery</h1>
      <p class="gallery__intro">Static A2UI 1.0 messages rendered by a2ui-vue. No agent is needed.</p>
      <section v-for="[group, list] in groups" :key="group" class="gallery__group">
        <h2 class="gallery__heading">{{ group }}</h2>
        <button
          v-for="example in list"
          :key="`${example.group}/${example.title}`"
          class="gallery__item"
          :class="{ 'gallery__item--active': selected === example }"
          @click="open(example)"
        >
          {{ example.title }}
        </button>
      </section>
    </aside>

    <main class="gallery__stage">
      <header class="gallery__toolbar">
        <div class="gallery__heading-block">
          <strong>{{ selected.title }}</strong>
          <p v-if="selected.description" class="gallery__description">{{ selected.description }}</p>
        </div>
        <label class="gallery__toggle">
          <input v-model="showSource" type="checkbox" />
          Show messages
        </label>
      </header>
      <pre v-if="showSource" class="gallery__source">{{ source }}</pre>
      <section v-else class="gallery__surface">
        <A2uiSurface v-for="surface in surfaces" :key="surface.id" :surface-id="surface.id" />
      </section>
      <ul v-if="rejected.length" class="gallery__log" role="alert">
        <li v-for="(error, index) in rejected" :key="index">{{ error.error.code }}: {{ error.error.message }}</li>
      </ul>
    </main>

    <aside class="gallery__log-panel">
      <h2 class="gallery__heading">Renderer → agent</h2>
      <p v-if="outbound.length === 0" class="gallery__empty">Interact with the example to see what the renderer sends.</p>
      <ul class="gallery__log">
        <li v-for="(message, index) in outbound" :key="index">{{ JSON.stringify(message) }}</li>
      </ul>
    </aside>
  </div>
</template>

<style scoped>
.gallery {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr) 320px;
  height: 100vh;
  overflow: hidden;
}

.gallery__nav,
.gallery__stage,
.gallery__log-panel {
  padding: 20px;
  overflow: auto;
}

.gallery__nav,
.gallery__log-panel {
  border-right: 1px solid rgba(128, 128, 128, 0.25);
}

.gallery__log-panel {
  border-right: 0;
  border-left: 1px solid rgba(128, 128, 128, 0.25);
}

.gallery__title {
  margin: 0;
  font-size: 20px;
}

.gallery__intro,
.gallery__empty {
  margin: 8px 0 16px;
  opacity: 0.7;
  font-size: 14px;
}

.gallery__group {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 4px;
  margin-bottom: 16px;
}

.gallery__heading {
  margin: 0 0 8px;
  font-size: 12px;
  opacity: 0.6;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.gallery__item {
  padding: 8px 12px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.gallery__item--active {
  border-color: var(--a2ui-color-primary);
  color: var(--a2ui-color-primary);
}

.gallery__toolbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.gallery__heading-block {
  min-width: 0;
}

.gallery__description {
  margin: 6px 0 0;
  opacity: 0.7;
  font-size: 14px;
}

.gallery__toggle {
  font-size: 14px;
  opacity: 0.8;
}

.gallery__source {
  margin: 0;
  padding: 16px;
  border-radius: 8px;
  background: rgba(128, 128, 128, 0.12);
  font: 12px/1.5 ui-monospace, Consolas, monospace;
  overflow: auto;
}

.gallery__surface {
  width: 100%;
  max-width: 600px;
}

.gallery__log {
  margin: 0;
  padding-left: 20px;
  font: 12px/1.6 ui-monospace, Consolas, monospace;
  word-break: break-word;
}

.gallery__log-panel .gallery__heading {
  margin-top: 0;
}

@media (max-width: 1000px) {
  .gallery {
    grid-template-columns: 1fr;
    height: auto;
    min-height: 100vh;
    overflow: visible;
  }

  .gallery__nav,
  .gallery__stage,
  .gallery__log-panel {
    overflow: visible;
  }

  .gallery__nav,
  .gallery__log-panel {
    border: 0;
    border-bottom: 1px solid rgba(128, 128, 128, 0.25);
  }
}
</style>
