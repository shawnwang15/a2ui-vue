<script setup lang="ts">
import { computed, inject } from 'vue'
import type { ComponentNode, ResolvedChildRef } from '@a2ui/web_core'
import { resolveChildNodes } from '../host/childLookup'
import { A2UI_NODE_KEY } from '../plugin/context'
import { useSignal } from '../reactivity/useSignal'
import A2uiNode from './A2uiNode.vue'

/**
 * Renders the child a component's prop refers to. Give it one child or a list:
 *
 * ```vue
 * <A2uiChild :child="bound.child" />
 * <A2uiChild :children="bound.children" />
 * ```
 */
const props = defineProps<{
  child?: string | ResolvedChildRef | null
  children?: readonly (string | ResolvedChildRef)[] | null
}>()

const parent = inject(A2UI_NODE_KEY)
// Subscribing to the parent's properties keeps the lookup current when a child
// node is replaced in place.
const parentProps = useSignal(parent?.props)

const EMPTY_NODES: readonly ComponentNode[] = []

const nodes = computed<readonly ComponentNode[]>((previous) => {
  void parentProps.value
  if (!parent) {
    return previous?.length === 0 ? previous : EMPTY_NODES
  }
  const next = resolveChildNodes(parent, props.children ?? [props.child])
  if (previous && previous.length === next.length && previous.every((node, index) => node === next[index])) {
    return previous
  }
  return next
})
</script>

<template>
  <A2uiNode v-for="node in nodes" :key="node.id" :node="node" />
</template>
