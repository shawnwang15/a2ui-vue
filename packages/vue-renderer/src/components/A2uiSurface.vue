<script setup lang="ts">
import { computed, onUnmounted, provide, shallowRef, watch, type CSSProperties } from 'vue'
import { NodeResolver, effect, getValue, peekValue } from '@a2ui/web_core'
import type { ComponentNode, SurfaceModel } from '@a2ui/web_core'
import { HostPortalRegistry } from '../host/portalRegistry'
import { A2UI_SURFACE_KEY, useA2ui, useA2uiTheme } from '../plugin'
import A2uiNode from './A2uiNode.vue'
import HostedChildren from './HostedChildren.vue'

/**
 * Renders one surface of the current application's A2UI runtime.
 *
 * ```vue
 * <A2uiSurface v-for="surface in surfaces" :key="surface.id" :surface-id="surface.id" />
 * ```
 *
 * The surface's components render into light DOM with the official basic
 * catalog styles, themed by the host application through `--a2ui-*` custom
 * properties. In an SSR application wrap it in `<ClientOnly>`: the basic
 * components are custom elements that only exist in the browser.
 */
const props = defineProps<{
  surfaceId: string
}>()

const { surfaces } = useA2ui()
const { themeClass, themeStyle } = useA2uiTheme()

const surface = computed<SurfaceModel | undefined>(() =>
  surfaces.value.find((candidate) => candidate.id === props.surfaceId),
)

const scope = computed(() =>
  surface.value
    ? { surface: surface.value, registry: HostPortalRegistry.forSurface(surface.value) }
    : undefined,
)
provide(A2UI_SURFACE_KEY, scope)

const rootNode = shallowRef<ComponentNode>()
let resolver: NodeResolver | undefined
let stopRoot: (() => void) | undefined

function teardown() {
  stopRoot?.()
  stopRoot = undefined
  resolver?.dispose()
  resolver = undefined
}

watch(
  surface,
  (next) => {
    teardown()
    rootNode.value = undefined
    if (!next) {
      return
    }
    const created = new NodeResolver(next, next.defaultCatalog)
    resolver = created
    stopRoot = effect(() => {
      getValue(created.rootNode)
      rootNode.value = peekValue(created.rootNode)
    })
  },
  { immediate: true },
)

onUnmounted(teardown)

const style = computed<CSSProperties>(() => ({
  ...themeStyle.value,
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--a2ui-spacing-m, 1rem)',
  minWidth: 0,
}))
</script>

<template>
  <div v-if="surface" class="a2ui-surface" :class="themeClass" :style="style" :data-a2ui-surface="surfaceId">
    <A2uiNode v-if="rootNode" :node="rootNode" />
    <HostedChildren :owner="null" />
  </div>
</template>
