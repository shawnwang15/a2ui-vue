<script setup lang="ts">
import {
  computed,
  inject,
  onScopeDispose,
  provide,
  shallowRef,
  useTemplateRef,
  watch,
  type CSSProperties,
  type VNodeChild,
} from 'vue'
import { NodeResolver, effect, getValue, peekValue } from '@a2ui/web_core'
import type { ComponentNode, SurfaceModel } from '@a2ui/web_core'
import { getMarkdownRenderer } from '@a2ui/web_core/universal/host'
import { injectBasicCatalogStyles } from '@a2ui/web_core/v1_0'
import type { A2uiClient } from '../core/client'
import { markSurfaceRoot } from '../host/owner'
import { HostPortalRegistry } from '../host/portalRegistry'
import { installMarkdown } from '../markdown'
import {
  A2UI_CONTEXT_KEY,
  A2UI_SURFACE_KEY,
  type A2uiContext,
  type A2uiErrorFallbackProps,
  type A2uiSurfaceScope,
} from '../plugin/context'
import { defaultA2uiTheme, themeToClass, themeToStyle, type A2uiTheme } from '../theme'
import A2uiNode from './A2uiNode.vue'
import HostedChildren from './HostedChildren.vue'

/**
 * Renders one surface of an A2UI runtime.
 *
 * ```vue
 * <A2uiSurface v-for="surface in surfaces" :key="surface.id" :surface-id="surface.id" />
 * ```
 *
 * Pass `:client` to render without `app.use(createA2ui())`, or `:theme` to
 * override the application theme for this surface alone. Named slots `#empty`,
 * `#loading` and `#error` customize absent surfaces, streaming roots and
 * component failures.
 */
const props = defineProps<{
  surfaceId: string
  /** Uses this client instead of the one installed by `createA2ui()`. */
  client?: A2uiClient
  /** Overrides the application theme for this surface only. */
  theme?: A2uiTheme
}>()

const slots = defineSlots<{
  empty?: () => VNodeChild
  loading?: (props: { surface: SurfaceModel }) => VNodeChild
  error?: (props: A2uiErrorFallbackProps) => VNodeChild
}>()

const ambient = inject(A2UI_CONTEXT_KEY, null)
if (!props.client && !ambient) {
  throw new Error(
    '[a2ui-vue] <A2uiSurface> requires either an installed runtime (app.use(createA2ui())) or a :client prop.',
  )
}

if (!ambient) {
  if (!getMarkdownRenderer()) {
    installMarkdown()
  }
  injectBasicCatalogStyles()
}

const localSurfaces = shallowRef<readonly SurfaceModel[]>([])
watch(
  () => props.client,
  (client, _previous, onCleanup) => {
    if (!client) {
      localSurfaces.value = []
      return
    }
    localSurfaces.value = [...client.getSurfaces().values()]
    const onCreated = client.onSurfaceCreated((created) => {
      if (!localSurfaces.value.includes(created)) {
        localSurfaces.value = [...localSurfaces.value, created]
      }
    })
    const onDeleted = client.onSurfaceDeleted((id) => {
      localSurfaces.value = localSurfaces.value.filter((candidate) => candidate.id !== id)
    })
    onCleanup(() => {
      onCreated.unsubscribe()
      onDeleted.unsubscribe()
    })
  },
  { immediate: true },
)

const activeSurfaces = computed(() => (props.client ? localSurfaces.value : ambient!.surfaces.value))
const localTheme = shallowRef<A2uiTheme>(props.theme ?? ambient?.theme.value ?? defaultA2uiTheme)
watch(
  () => props.theme,
  (next) => {
    if (next !== undefined) {
      localTheme.value = next
    } else if (ambient) {
      localTheme.value = ambient.theme.value
    } else {
      localTheme.value = defaultA2uiTheme
    }
  },
)
if (ambient) {
  watch(ambient.theme, (next) => {
    if (props.theme === undefined) {
      localTheme.value = next
    }
  })
}

const scopedContext: A2uiContext = {
  get client() {
    return props.client ?? ambient!.client
  },
  surfaces: computed(() => activeSurfaces.value) as unknown as A2uiContext['surfaces'],
  theme: localTheme,
  setTheme: (next) => {
    if (props.theme === undefined && ambient) {
      ambient.setTheme(next)
    } else {
      localTheme.value = next
    }
  },
  errorFallback: ambient?.errorFallback,
}
provide(A2UI_CONTEXT_KEY, scopedContext)

const themeClass = computed(() => themeToClass(localTheme.value))
const themeStyle = computed(() => themeToStyle(localTheme.value))

const surface = computed<SurfaceModel | undefined>(() =>
  activeSurfaces.value.find((candidate) => candidate.id === props.surfaceId),
)

const scope = computed<A2uiSurfaceScope | undefined>(() =>
  surface.value
    ? {
        surface: surface.value,
        registry: HostPortalRegistry.forSurface(surface.value),
        errorSlot: slots.error,
      }
    : undefined,
)
provide(A2UI_SURFACE_KEY, scope)

const root = useTemplateRef<HTMLElement>('root')
watch([root, surface], ([element, current]) => markSurfaceRoot(element, current), { flush: 'post', immediate: true })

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

onScopeDispose(teardown)

const style = computed<CSSProperties>(() => ({
  ...themeStyle.value,
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--a2ui-spacing-m, 1rem)',
  minWidth: 0,
}))
</script>

<template>
  <div v-if="surface" ref="root" class="a2ui-surface" :class="themeClass" :style="style" :data-a2ui-surface="surfaceId">
    <slot v-if="slots.loading && (!rootNode || rootNode.state === 'pending')" name="loading" :surface="surface" />
    <A2uiNode v-else-if="rootNode" :key="rootNode.id" :node="rootNode" />
    <HostedChildren :owner="null" />
  </div>
  <slot v-else name="empty" />
</template>
