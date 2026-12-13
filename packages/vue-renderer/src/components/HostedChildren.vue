<script setup lang="ts">
import { computed, inject } from 'vue'
import { useHostedNodes } from '../host/useHostedNodes'
import { A2UI_SURFACE_KEY } from '../plugin/context'
import A2uiVueNode from './A2uiVueNode.vue'

/**
 * Renders Vue content into the host elements another framework created inside
 * this boundary. Each host gets the component for its node through a Teleport,
 * so the content stays in this Vue tree and keeps its provided context.
 */
const props = defineProps<{
  /** The boundary whose hosts to render. `null` is the surface itself. */
  owner?: object | null
}>()

const scope = inject(A2UI_SURFACE_KEY)
const registry = computed(() => scope?.value?.registry)
const nodes = useHostedNodes(registry, () => props.owner ?? null)
</script>

<template>
  <Teleport v-for="entry in nodes" :key="entry.node.id" :to="entry.host">
    <A2uiVueNode :node="entry.node" :host="entry.host" />
  </Teleport>
</template>
