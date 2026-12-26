<script setup lang="ts">
import { computed, inject, onErrorCaptured, provide, shallowRef, watch } from 'vue'
import { effect, getValue, ResolvedBinding, setValue } from '@a2ui/web_core'
import type { ComponentNode } from '@a2ui/web_core'
import { bindHostAccessibility, createAccessibilityTargets } from '@a2ui/web_core/universal/host'
import { isVueComponentImplementation } from '../catalog/defineVueComponent'
import { markHostOwner } from '../host/owner'
import {
  A2UI_ACCESSIBILITY_KEY,
  A2UI_CONTEXT_KEY,
  A2UI_NODE_KEY,
  A2UI_SURFACE_KEY,
  type A2uiErrorFallbackProps,
} from '../plugin/context'
import A2uiErrorFallback from './fallbacks/A2uiErrorFallback.vue'
import { A2uiNodeFallback } from './fallbacks/A2uiNodeFallback'
import HostedChildren from './HostedChildren.vue'

/**
 * Mounts the Vue component of a node and gives it its node to bind to
 * (`useA2uiComponent`). It keeps the node's `@accessibility` and `weight`
 * flex style on the host and on the elements the component marks. It is also
 * the error boundary of that component: a failed render shows a retry instead
 * of taking the surface down.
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
const implementation = computed(() => {
  const impl = props.node.impl
  return impl && isVueComponentImplementation(impl) ? impl : undefined
})
const component = computed(() => implementation.value?.component)

const targets = createAccessibilityTargets()
watch(
  [() => props.host, () => props.node],
  ([host, node], _previous, onCleanup) => {
    if (!host) return
    markHostOwner(host, owner)
    const stopAccessibility = bindHostAccessibility(host, node, targets)
    const impl = node.impl
    const isContents = impl && isVueComponentImplementation(impl) && impl.hostDisplay === 'contents'
    let stopWeight: (() => void) | undefined
    if (!isContents) {
      stopWeight = effect(() => {
        const raw = getValue(node.props).weight
        const weight = raw instanceof ResolvedBinding ? raw.value : raw
        if (typeof weight === 'number') {
          host.style.flex = String(weight)
        } else {
          host.style.removeProperty('flex')
        }
      })
    }
    onCleanup(() => {
      stopAccessibility()
      stopWeight?.()
      if (!isContents) {
        host.style.removeProperty('flex')
      }
    })
  },
  { immediate: true },
)

provide(A2UI_NODE_KEY, props.node)
provide(A2UI_ACCESSIBILITY_KEY, {
  setTarget: (element) => setValue(targets.target, element),
  setErrors: (element) => setValue(targets.errors, element),
})

const context = inject(A2UI_CONTEXT_KEY, null)
const surfaceScope = inject(A2UI_SURFACE_KEY, undefined)

const failure = shallowRef<unknown>()
const hasFailure = shallowRef(false)

function retry(): void {
  hasFailure.value = false
  failure.value = undefined
}

// Note: Vue 3 replaces `info` strings with URL error codes in production builds,
// so never filter on dev-only `info` text here.
onErrorCaptured((error) => {
  console.error(`[a2ui-vue] Component "${props.node.componentId}" failed.`, error)
  failure.value = error
  hasFailure.value = true
  return false
})

const errorSlot = computed(() => surfaceScope?.value?.errorSlot)
const errorFallbackComponent = computed(() => context?.errorFallback)
const errorFallbackProps = computed<A2uiErrorFallbackProps>(() => ({
  componentId: props.node.componentId,
  error: failure.value,
  retry,
}))
// Stable functional component so `#error` slot state survives parent re-renders.
const RenderErrorSlot = () => errorSlot.value?.(errorFallbackProps.value)
</script>

<template>
  <template v-if="hasFailure">
    <RenderErrorSlot v-if="errorSlot" />
    <component :is="errorFallbackComponent" v-else-if="errorFallbackComponent" v-bind="errorFallbackProps" />
    <A2uiErrorFallback v-else :component-id="node.componentId" :error="failure" @retry="retry" />
  </template>
  <component :is="component" v-else-if="component" />
  <A2uiNodeFallback v-else state="unrenderable" />
  <HostedChildren :owner="owner" />
</template>
