<script setup lang="ts">
import { computed, useTemplateRef, watch } from 'vue'
import type { ComponentNode } from '@a2ui/web_core'
import {
  isWebComponentImplementation,
  registerUniversalElement,
  type A2uiWebComponentElement,
  type WebComponentImplementation,
} from '@a2ui/web_core/universal/host'
import { isVueComponentImplementation, type VueComponentImplementation } from '../catalog/defineVueComponent'
import { markHostOwner } from '../host/owner'
import { A2uiNodeFallback } from './fallbacks/A2uiNodeFallback'
import A2uiVueNode from './A2uiVueNode.vue'
import HostedChildren from './HostedChildren.vue'

/**
 * Renders one resolved node. A Vue implementation mounts here, inside the
 * `<a2ui-vue-*>` host that carries its accessibility attributes; a custom
 * element implementation (the official basic catalog) is created here for the
 * element to bind to, and whatever it creates for Vue components comes back
 * through `HostedChildren`.
 */
const props = defineProps<{
  node: ComponentNode
}>()

const owner: object = {}
const supportsCustomElements = typeof customElements !== 'undefined'

const vueImplementation = computed<VueComponentImplementation | undefined>(() => {
  const impl = props.node.impl
  return impl && isVueComponentImplementation(impl) ? impl : undefined
})
const vueHost = useTemplateRef<HTMLElement>('vueHost')

const webImplementation = computed<WebComponentImplementation | undefined>(() => {
  const impl = props.node.impl
  return impl && isWebComponentImplementation(impl) ? impl : undefined
})

watch(
  webImplementation,
  (impl) => {
    if (impl) registerUniversalElement(impl)
  },
  { immediate: true },
)

let element: A2uiWebComponentElement | null = null

function setElement(target: unknown) {
  if (!(target instanceof Element)) {
    element = null
    return
  }
  element = target as A2uiWebComponentElement
  markHostOwner(element, owner)
  element.node = props.node
}

watch(
  () => props.node,
  (node) => {
    if (element) element.node = node
  },
)
</script>

<template>
  <A2uiNodeFallback v-if="!node.impl || node.isPlaceholder" :state="node.state" />
  <component
    v-else-if="vueImplementation"
    :is="vueImplementation.tagName"
    :key="node.id"
    ref="vueHost"
    style="display: contents"
  >
    <A2uiVueNode :node="node" :host="vueHost ?? undefined" />
  </component>
  <template v-else-if="webImplementation && supportsCustomElements">
    <component :is="webImplementation.tagName" :key="node.id" :ref="setElement" />
    <HostedChildren :owner="owner" />
  </template>
  <A2uiNodeFallback v-else state="unrenderable" />
</template>
