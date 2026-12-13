<script setup lang="ts">
import { computed, onErrorCaptured, provide, shallowRef, watch } from 'vue'
import { setValue } from '@a2ui/web_core'
import type { ComponentNode } from '@a2ui/web_core'
import { bindHostAccessibility, createAccessibilityTargets } from '@a2ui/web_core/universal/host'
import { isVueComponentImplementation } from '../catalog/defineVueComponent'
import { markHostOwner } from '../host/owner'
import { A2UI_ACCESSIBILITY_KEY, A2UI_NODE_KEY } from '../plugin/context'
import A2uiErrorFallback from './fallbacks/A2uiErrorFallback.vue'
import { A2uiNodeFallback } from './fallbacks/A2uiNodeFallback'
import HostedChildren from './HostedChildren.vue'

/**
 * Mounts the Vue component of a node and gives it its node to bind to
 * (`useA2uiComponent`). It keeps the node's `@accessibility` on the host and
 * on the elements the component marks. It is also the error boundary of that
 * component: a failed render shows a retry instead of taking the surface down.
 */
const props = defineProps<{
  node: ComponentNode
  /**
   * The `<a2ui-vue-*>` element this content renders in: created by `A2uiNode`,
   * or by another framework's container.
   */
  host?: HTMLElement
}>()

const owner: object = {}
const component = computed(() => {
  const impl = props.node.impl
  return impl && isVueComponentImplementation(impl) ? impl.component : undefined
})

const targets = createAccessibilityTargets()
watch(
  [() => props.host, () => props.node],
  ([host, node], _previous, onCleanup) => {
    if (!host) return
    markHostOwner(host, owner)
    onCleanup(bindHostAccessibility(host, node, targets))
  },
  { immediate: true },
)

provide(A2UI_NODE_KEY, props.node)
provide(A2UI_ACCESSIBILITY_KEY, {
  setTarget: (element) => setValue(targets.target, element),
  setErrors: (element) => setValue(targets.errors, element),
})

const failure = shallowRef<unknown>()
onErrorCaptured((error, _instance, info) => {
  if (info !== 'render function' && info !== 'setup function') {
    return undefined
  }
  console.error(`[a2ui-vue] Component "${props.node.componentId}" failed to render.`, error)
  failure.value = error
  return false
})
</script>

<template>
  <A2uiErrorFallback v-if="failure" :component-id="node.componentId" @retry="failure = undefined" />
  <component :is="component" v-else-if="component" />
  <A2uiNodeFallback v-else state="unrenderable" />
  <HostedChildren :owner="owner" />
</template>
