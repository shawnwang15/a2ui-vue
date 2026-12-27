<script setup lang="ts">
import { computed, useTemplateRef, watch, type CSSProperties } from 'vue'
import type { ComponentNode } from '@a2ui/web_core'
import {
  dispatchA2uiElementConnected,
  isWebComponentImplementation,
  registerUniversalElement,
  type A2uiWebComponentElement,
  type WebComponentImplementation,
} from '@a2ui/web_core/universal/host'
import { isVueComponentImplementation, type VueComponentImplementation } from '../catalog/defineVueComponent'
import { markDirectHost } from '../host/hostElement'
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

const vueHostStyle = computed<CSSProperties>(() => {
  const mode = vueImplementation.value?.hostDisplay ?? 'block'
  if (mode === 'contents') {
    return { display: 'contents' }
  }
  if (mode === 'flex') {
    return { display: 'flex', flexDirection: 'column', minWidth: '0' }
  }
  return { display: 'block', minWidth: '0' }
})

// A host this component renders itself carries its node like one a non-Vue
// container creates, and reports itself the way the official elements do. It is
// marked first so it is not also registered for a Teleported render.
watch(
  [vueHost, () => props.node],
  ([host, node]) => {
    if (!host) return
    markDirectHost(host)
    ;(host as A2uiWebComponentElement).node = node
    dispatchA2uiElementConnected(host as A2uiWebComponentElement)
  },
  { flush: 'post', immediate: true },
)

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
  const connected = element
  markHostOwner(connected, owner)
  connected.node = props.node
  // `A2uiLitElement`s report themselves; other base classes rely on the renderer.
  queueMicrotask(() => dispatchA2uiElementConnected(connected))
}

// Run post-flush and verify tag match so replacing `props.node` with a
// different component type never assigns the new node onto the outgoing element.
watch(
  () => props.node,
  (node) => {
    const tagName = webImplementation.value?.tagName
    if (element && tagName && element.tagName.toLowerCase() === tagName) {
      element.node = node
    }
  },
  { flush: 'post' },
)
</script>

<template>
  <A2uiNodeFallback v-if="!node.impl || node.isPlaceholder" :state="node.state" />
  <component
    v-else-if="vueImplementation"
    :is="vueImplementation.tagName"
    :key="node.id"
    ref="vueHost"
    :style="vueHostStyle"
  >
    <A2uiVueNode :key="node.id" :node="node" :host="vueHost ?? undefined" />
  </component>
  <template v-else-if="webImplementation && supportsCustomElements">
    <component :is="webImplementation.tagName" :key="node.id" :ref="setElement" />
    <HostedChildren :owner="owner" />
  </template>
  <A2uiNodeFallback v-else state="unrenderable" />
</template>
