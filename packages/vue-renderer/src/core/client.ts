import {
  MessageProcessor,
  type Catalog,
  type ComponentApi,
  type ExecutionContext,
  type RendererCapabilities,
  type RendererErrorMessage,
  type Subscription,
  type SurfaceModel,
} from '@a2ui/web_core'
import { basicCatalog } from '@a2ui/web_core/v1_0'
import type { AgentToRendererMessage } from '@a2ui/web_core/v1_0'
import { getRendererCapabilities } from './capabilities'
import type { A2uiOutboundHandler } from './outbound'
import { A2UI_PROTOCOL_VERSION } from './version'

export type A2uiInboundMessage = AgentToRendererMessage

export type A2uiInboundPayload =
  | AgentToRendererMessage
  | readonly AgentToRendererMessage[]
  | { readonly messages: readonly AgentToRendererMessage[] }

/** The `a2uiRendererDataModel` transport metadata: the data model of every surface created with `sendDataModel`. */
export type A2uiRendererDataModel = {
  readonly version: typeof A2UI_PROTOCOL_VERSION
  readonly surfaces: Readonly<Record<string, unknown>>
}

/**
 * The transport metadata A2UI 1.0 asks a renderer to attach to every message it sends to an agent.
 * A type alias rather than an interface, so it fits a transport's `Record<string, unknown>` metadata.
 */
export type A2uiRendererMetadata = {
  readonly a2uiRendererCapabilities: RendererCapabilities
  /** Present only while at least one selected surface was created with `sendDataModel: true`. */
  readonly a2uiRendererDataModel?: A2uiRendererDataModel
}

export interface A2uiRendererDataModelOptions {
  /**
   * Only these surfaces. A data model may only reach the agent that created its
   * surface, so pass the surfaces of the receiving agent when several agents
   * share one client.
   */
  readonly surfaceIds?: Iterable<string>
}

export interface A2uiClientOptions {
  /** Catalogs the renderer accepts. Defaults to the official basic catalog. */
  readonly catalogs?: readonly Catalog<ComponentApi>[]
  /**
   * Receives every renderer-to-agent message. Without it nothing leaves the
   * renderer: actions are dropped, functions the renderer does not implement
   * fail locally instead of being routed to the agent, and the result of each
   * `callRendererFunction` never reaches the agent that asked for it.
   *
   * Attach `client.getRendererMetadata()` to what you send, and read it before
   * the handler's first `await`: the agent treats that data model as the state
   * at the time of the message.
   */
  readonly onOutbound?: A2uiOutboundHandler
  /** Receives each message the renderer had to reject. */
  readonly onError?: (error: RendererErrorMessage) => void
}

/**
 * Owns the official `MessageProcessor` and speaks A2UI 1.0 only.
 *
 * Transport is not part of this class: feed it `AgentToRendererMessage`s and
 * forward what `onOutbound` emits to your agent.
 */
export class A2uiClient {
  readonly processor: MessageProcessor
  private readonly hasOutbound: boolean
  private warnedNoOutbound = false

  constructor(options: A2uiClientOptions = {}) {
    this.hasOutbound = options.onOutbound !== undefined
    this.processor = new MessageProcessor([...(options.catalogs ?? [basicCatalog])], undefined, {
      // The processor defaults to v0.9; pin it so 1.0 payloads never hit the 0.9 adapter.
      version: A2UI_PROTOCOL_VERSION,
      outboundListener: options.onOutbound,
      unifiedOutbound: options.onOutbound !== undefined,
      reportErrorsOnly: true,
      errorHandler: options.onError,
    })
  }

  get catalogs(): readonly Catalog<ComponentApi>[] {
    return this.processor.catalogs
  }

  getSurfaces(): ReadonlyMap<string, SurfaceModel> {
    return this.processor.getSurfaces()
  }

  getSurface(surfaceId: string): SurfaceModel | undefined {
    return this.processor.getSurface(surfaceId)
  }

  onSurfaceCreated(handler: (surface: SurfaceModel) => void): Subscription {
    return this.processor.onSurfaceCreated(handler)
  }

  onSurfaceDeleted(handler: (surfaceId: string) => void): Subscription {
    return this.processor.onSurfaceDeleted(handler)
  }

  /**
   * Applies messages synchronously, in order, and returns the ones the renderer rejected.
   *
   * A `callRendererFunction` runs after the messages before it have taken effect and
   * does not hold up the ones after it. Its `rendererFunctionResponse` goes out once,
   * through `onOutbound`.
   */
  processMessages(messages: A2uiInboundPayload, context?: ExecutionContext): RendererErrorMessage[] {
    if (!this.hasOutbound && !this.warnedNoOutbound && carriesRendererFunctionCall(messages)) {
      this.warnedNoOutbound = true
      console.warn(
        '[a2ui-vue] Received callRendererFunction without an onOutbound handler: A2UI 1.0 requires a ' +
          'rendererFunctionResponse for every call, but this client has no way to send it to the agent.',
      )
    }
    return this.processor.processMessagesWithErrors(messages, context)
  }

  getRendererCapabilities(): RendererCapabilities {
    return getRendererCapabilities(this.processor)
  }

  /**
   * A snapshot of the data model of each surface created with `sendDataModel: true`,
   * or `undefined` when there is none to send.
   */
  getRendererDataModel(options: A2uiRendererDataModelOptions = {}): A2uiRendererDataModel | undefined {
    // Pinning the version keeps the processor from throwing when surfaces of several versions coexist.
    const model = this.processor.getRendererDataModel(A2UI_PROTOCOL_VERSION)
    if (!model) {
      return undefined
    }
    const selected = options.surfaceIds === undefined ? undefined : new Set(options.surfaceIds)
    const surfaces = Object.entries(model.surfaces as Record<string, unknown>).filter(
      ([surfaceId]) => selected === undefined || selected.has(surfaceId),
    )
    if (surfaces.length === 0) {
      return undefined
    }
    // The processor hands out live objects; a transport that serializes after an `await` must not see later edits.
    return { version: A2UI_PROTOCOL_VERSION, surfaces: structuredClone(Object.fromEntries(surfaces)) }
  }

  /** `a2uiRendererCapabilities` and, when a surface asks for it, `a2uiRendererDataModel`, ready for message metadata. */
  getRendererMetadata(options: A2uiRendererDataModelOptions = {}): A2uiRendererMetadata {
    const dataModel = this.getRendererDataModel(options)
    return {
      a2uiRendererCapabilities: this.getRendererCapabilities(),
      ...(dataModel && { a2uiRendererDataModel: dataModel }),
    }
  }

  dispose(): void {
    this.processor.dispose()
  }
}

function carriesRendererFunctionCall(payload: A2uiInboundPayload): boolean {
  const messages: readonly unknown[] = Array.isArray(payload)
    ? payload
    : payload && typeof payload === 'object' && 'messages' in payload && Array.isArray(payload.messages)
      ? payload.messages
      : [payload]
  return messages.some((message) => !!message && typeof message === 'object' && 'callRendererFunction' in message)
}

export function createA2uiClient(options: A2uiClientOptions = {}): A2uiClient {
  return new A2uiClient(options)
}
