<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { A2uiSurface, useA2ui, type A2uiInboundPayload } from 'a2ui-vue'
import { EXAMPLES, SURFACE_IDS, type DemoName } from './liveDemoExamples'
import { outbound } from '../outbound'

const props = defineProps<{ name: DemoName }>()

const { client, surfaces } = useA2ui()

const source = computed(() => JSON.stringify(EXAMPLES[props.name], null, 2))
const shown = computed(() => surfaces.value.filter((surface) => SURFACE_IDS[props.name].includes(surface.id)))
const sent = computed(() =>
  outbound.value.flatMap((message) =>
    'action' in message && SURFACE_IDS[props.name].includes(message.action.surfaceId)
      ? [JSON.stringify(message.action)]
      : [],
  ),
)

// The official components are custom elements, so a demo comes alive in the browser alone.
onMounted(() => {
  client.processMessages(EXAMPLES[props.name] as A2uiInboundPayload)
})
</script>

<template>
  <div class="live-demo">
    <div class="live-demo__surface">
      <A2uiSurface v-for="surface in shown" :key="surface.id" :surface-id="surface.id" />
    </div>
    <p v-for="(entry, index) in sent" :key="index" class="live-demo__log">
      Renderer → agent: <code>{{ entry }}</code>
    </p>
    <details class="live-demo__source">
      <summary>Messages</summary>
      <pre>{{ source }}</pre>
    </details>
  </div>
</template>

<style scoped>
.live-demo {
  margin: 16px 0;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
}

.live-demo__surface {
  max-width: 420px;
}

.live-demo__log {
  margin: 12px 0 0;
  font-size: 13px;
  word-break: break-all;
}

.live-demo__source {
  margin-top: 12px;
  font-size: 13px;
}

.live-demo__source pre {
  max-height: 320px;
  padding: 12px;
  border-radius: 8px;
  background: var(--vp-code-block-bg);
  overflow: auto;
}
</style>
