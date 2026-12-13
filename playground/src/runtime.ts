import { shallowRef } from 'vue'
import { z } from 'zod'
import {
  A2UI_CONTEXT_KEY,
  basicCatalog,
  createA2uiClient,
  createFunctionImplementation,
  createVueCatalog,
  defaultA2uiTheme,
  extendCatalog,
  isActionMessage,
  isCallAgentFunctionMessage,
  isErrorMessage,
  isRendererFunctionResponseMessage,
  type A2uiClient,
  type A2uiContext,
  type A2uiInboundPayload,
  type A2uiOutboundMessage,
  type A2uiTheme,
  type Catalog,
  type ComponentApi,
  type RendererErrorMessage,
  type SurfaceModel,
} from 'a2ui-vue'
import { vueButton } from './overrides/vueButton'
import { vueStatCard } from './overrides/vueStatCard'
import { vueTextField } from './overrides/vueTextField'

/**
 * How the playground fills its catalogs:
 * - `official`: the official basic catalog, unchanged.
 * - `vue-overrides`: the same catalog id, with `Button` and `TextField` drawn by Vue components.
 * - `extra-catalog`: the basic catalog plus a catalog of its own that adds `StatCard`.
 *
 * Every mode also holds `RPC_CATALOG_ID`, the basic catalog plus `shout`, for the RPC page.
 */
export type CatalogMode = 'official' | 'vue-overrides' | 'extra-catalog'

export const EXTRA_CATALOG_ID = 'https://example.com/a2ui-vue/playground/extra-catalog.json'
export const RPC_CATALOG_ID = 'https://example.com/a2ui-vue/playground/rpc-catalog.json'

export const theme = shallowRef<A2uiTheme>(defaultA2uiTheme)
export const mode = shallowRef<CatalogMode>('official')
export const surfaces = shallowRef<readonly SurfaceModel[]>([])
export const outbound = shallowRef<readonly A2uiOutboundMessage[]>([])
export const errors = shallowRef<readonly RendererErrorMessage[]>([])

const client = shallowRef<A2uiClient>()
let unsubscribe: (() => void) | undefined
let lastPayload: unknown

// A function the renderer implements, so the agent can call it through callRendererFunction.
const shout = createFunctionImplementation(
  {
    name: 'shout',
    returnType: 'string',
    schema: z.object({ text: z.string() }),
    description: 'Upper-cases its text.',
    allowedCallers: 'rendererOrAgent',
  },
  (args) => args.text.toUpperCase(),
)

const rpcCatalog = extendCatalog(basicCatalog, { catalogId: RPC_CATALOG_ID, functions: [shout] })

function catalogsFor(next: CatalogMode): Catalog<ComponentApi>[] {
  if (next === 'vue-overrides') {
    return [extendCatalog(basicCatalog, { components: [vueButton, vueTextField] }), rpcCatalog]
  }
  if (next === 'extra-catalog') {
    return [basicCatalog, rpcCatalog, createVueCatalog({ id: EXTRA_CATALOG_ID, components: [vueStatCard] })]
  }
  return [basicCatalog, rpcCatalog]
}

/** Replaces the runtime, and with it every surface, by one that holds the catalogs of `next`. */
export function startRuntime(next: CatalogMode = mode.value): void {
  unsubscribe?.()
  client.value?.dispose()
  surfaces.value = []
  errors.value = []
  const created = createA2uiClient({
    catalogs: catalogsFor(next),
    onOutbound: (message) => {
      outbound.value = [...outbound.value, message]
      answerAgentCall(created, message)
    },
  })
  const onCreated = created.onSurfaceCreated((surface) => {
    if (!surfaces.value.includes(surface)) {
      surfaces.value = [...surfaces.value, surface]
    }
  })
  const onDeleted = created.onSurfaceDeleted((surfaceId) => {
    surfaces.value = surfaces.value.filter((surface) => surface.id !== surfaceId)
  })
  unsubscribe = () => {
    onCreated.unsubscribe()
    onDeleted.unsubscribe()
  }
  client.value = created
  mode.value = next
  if (lastPayload !== undefined) {
    load(lastPayload)
  }
}

/** Applies agent messages to the current runtime and returns the ones it rejected. */
export function load(payload: unknown): readonly RendererErrorMessage[] {
  const current = client.value
  if (!current) {
    return []
  }
  lastPayload = payload
  const rejected = current.processMessages(payload as A2uiInboundPayload)
  errors.value = rejected
  return rejected
}

export function clearSurfaces(): void {
  for (const surfaceId of [...(client.value?.getSurfaces().keys() ?? [])]) {
    client.value?.processor.model.deleteSurface(surfaceId)
  }
  lastPayload = undefined
}

/** The runtime the a2ui-vue components read through `useA2ui()`. */
export const runtimeContext: A2uiContext = {
  get client(): A2uiClient {
    if (!client.value) {
      throw new Error('[playground] The runtime is not started.')
    }
    return client.value
  },
  surfaces,
  theme,
  setTheme: (next) => {
    theme.value = next
  },
}

export { A2UI_CONTEXT_KEY }

/** Stands in for an agent that answers the functions this renderer leaves to it. */
function answerAgentCall(current: A2uiClient, message: A2uiOutboundMessage): void {
  if (!isCallAgentFunctionMessage(message)) {
    return
  }
  const call = message.callAgentFunction
  const name = call.callFunction['@call'] ?? ''
  window.setTimeout(() => {
    current.processMessages({
      version: '1.0',
      agentFunctionResponse: {
        functionCallId: call.functionCallId,
        value: name === 'fetchPrice' ? 128.5 : `The agent answered "${name}".`,
      },
    })
  }, 600)
}

/** One line per outbound message, for the log panel. */
export function summarizeOutbound(message: A2uiOutboundMessage): string {
  if (isActionMessage(message)) {
    return `action ${message.action.name} ${JSON.stringify(message.action.context)}`
  }
  if (isCallAgentFunctionMessage(message)) {
    return `callAgentFunction ${message.callAgentFunction.callFunction['@call']}`
  }
  if (isRendererFunctionResponseMessage(message)) {
    return `rendererFunctionResponse ${JSON.stringify(message.rendererFunctionResponse.value)}`
  }
  if (isErrorMessage(message)) {
    return `error ${message.error.code}: ${message.error.message}`
  }
  return 'unknown message'
}
