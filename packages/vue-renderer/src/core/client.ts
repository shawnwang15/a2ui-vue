import {
  A2uiCatalogError,
  A2uiValidationError,
  MessageProcessor,
  RELAXED_VALIDATION,
  STRICT_VALIDATION,
  defaultVersionAdapterFactory,
  isCatalogVersionCompatible,
  normalizeJsonPointer,
  type A2uiErrorPayload,
  type A2uiWarningPayload,
  type Catalog,
  type ComponentApi,
  type ExecutionContext,
  type FunctionApi,
  type RendererCapabilities,
  type RendererErrorMessage,
  type Subscription,
  type SurfaceModel,
  type ValidationConfig,
  type VersionAdapterResolver,
} from '@a2ui/web_core'
import { basicCatalog } from '@a2ui/web_core/v1_0'
import type { AgentToRendererMessage, RendererFunctionResponseMessage } from '@a2ui/web_core/v1_0'
import { getRendererCapabilities, type A2uiCapabilitiesOptions } from './capabilities'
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

export type A2uiRendererMetadataOptions = A2uiRendererDataModelOptions & A2uiCapabilitiesOptions

/**
 * How strictly inbound messages are checked. Whatever the mode, only
 * `version: "1.0"` messages are accepted and nesting deeper than 50 levels is
 * rejected with `RECURSION_LIMIT_EXCEEDED`.
 *
 * - `'relaxed'` accepts what a streaming agent sends: components ahead of the
 *   children they reference, a missing root, components and functions no
 *   catalog defines, and a `createSurface.theme`, which it ignores.
 * - `'strict'` rejects all of those. Agent-side functions must then be declared,
 *   without an implementation, in the catalog their calls resolve to.
 * - A `ValidationConfig` picks the rules one by one.
 */
export type A2uiValidationMode = 'relaxed' | 'strict' | ValidationConfig

export interface A2uiClientOptions {
  /**
   * Catalogs the renderer accepts. Defaults to the official basic catalog. A
   * catalog may declare functions without implementing them; calls to those
   * go to the agent.
   */
  readonly catalogs?: readonly Catalog<ComponentApi, FunctionApi>[]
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
  /**
   * Receives each `error` message the renderer reports: messages it had to
   * reject, and failures of bindings, checks and actions while they run.
   */
  readonly onError?: (error: RendererErrorMessage) => void
  /**
   * Receives the non-fatal warnings of every surface, such as a binding to a
   * path the data model does not hold (`MISSING_DATA_BINDING`).
   */
  readonly onWarning?: (warning: A2uiWarningPayload) => void
  /** How strictly inbound messages are checked. Defaults to `'relaxed'`. */
  readonly validation?: A2uiValidationMode
}

/**
 * Owns the official `MessageProcessor` and speaks A2UI 1.0 only.
 *
 * Transport is not part of this class: feed it `AgentToRendererMessage`s and
 * forward what `onOutbound` emits to your agent.
 */
export class A2uiClient {
  readonly processor: MessageProcessor
  /** The validation rules inbound messages and agent calls are checked against. */
  readonly validationConfig: ValidationConfig
  private readonly onOutbound?: A2uiOutboundHandler
  private readonly onError?: (error: RendererErrorMessage) => void
  private readonly runtimeErrors: Subscription
  private readonly lifecycleSubscriptions: Subscription[] = []
  private readonly warningSubscriptions = new Map<string, Subscription>()
  /** Errors raised while `processMessages` runs, held until it knows which ones the processor reported. */
  private pendingErrors?: A2uiErrorPayload[]
  /** `processMessagesAsync` calls in flight. Their errors cannot be matched synchronously. */
  private asyncRuns = 0
  private deferredErrors: A2uiErrorPayload[] = []
  private handledErrors: RendererErrorMessage[] = []
  private warnedNoOutbound = false
  private disposed = false

  constructor(options: A2uiClientOptions = {}) {
    this.onOutbound = options.onOutbound
    this.onError = options.onError
    this.validationConfig = toValidationConfig(options.validation)
    this.processor = new MessageProcessor([...(options.catalogs ?? [basicCatalog])], undefined, {
      // Sets the version of capabilities and of errors that name none; message routing is the adapters' job.
      version: A2UI_PROTOCOL_VERSION,
      adapterRegistry: v1OnlyAdapters,
      validationConfig: this.validationConfig,
      outboundListener: options.onOutbound,
      unifiedOutbound: options.onOutbound !== undefined,
      reportErrorsOnly: true,
      errorHandler: (message) => {
        if (this.disposed) {
          return
        }
        if (!this.pendingErrors && this.asyncRuns > 0) {
          this.handledErrors.push(message)
        }
        this.onError?.(message)
      },
    })
    // The processor reports only the messages it rejects. A binding, check or
    // action that fails later reports to the surface, and A2UI 1.0 asks for an
    // `error` message for those as well.
    this.runtimeErrors = this.processor.model.onError.subscribe((payload) => {
      if (this.disposed) {
        return
      }
      if (this.pendingErrors) {
        this.pendingErrors.push(payload)
      } else if (this.asyncRuns > 0) {
        // The processor reports a rejected message to the surface first and to its error handler right
        // after, so what it handled is only known once this turn ends.
        this.deferredErrors.push(payload)
        queueMicrotask(() => this.flushDeferredErrors())
      } else {
        this.reportError(payload)
      }
    })
    const onWarning = options.onWarning
    if (onWarning) {
      this.lifecycleSubscriptions.push(
        this.processor.onSurfaceCreated((surface) => {
          this.warningSubscriptions.set(
            surface.id,
            surface.onWarning.subscribe((warning) => onWarning(warning)),
          )
        }),
        this.processor.onSurfaceDeleted((surfaceId) => {
          this.warningSubscriptions.get(surfaceId)?.unsubscribe()
          this.warningSubscriptions.delete(surfaceId)
        }),
      )
    }
  }

  get catalogs(): readonly Catalog<ComponentApi>[] {
    return this.processor.catalogs
  }

  /**
   * Registers another catalog. Surfaces created from now on can use it, and so
   * can every live surface, as A2UI 1.0 requires of a catalog registered
   * dynamically.
   */
  addCatalog(catalog: Catalog<ComponentApi, FunctionApi>): void {
    if (!isCatalogVersionCompatible(catalog.protocolVersion, A2UI_PROTOCOL_VERSION)) {
      throw new A2uiCatalogError(
        `Catalog '${catalog.id}' is for A2UI ${catalog.protocolVersion}; this renderer speaks ${A2UI_PROTOCOL_VERSION}.`,
      )
    }
    // web_core types catalogs as implementing every function; it routes the schema-only ones to the agent.
    const registered = catalog as Catalog<ComponentApi>
    this.processor.addCatalog(registered)
    // The processor only offers a new catalog to the surfaces created after it.
    for (const surface of this.processor.getSurfaces().values()) {
      if (isCatalogVersionCompatible(catalog.protocolVersion, surface.protocolVersion)) {
        ;(surface.availableCatalogs as Map<string, Catalog<ComponentApi>>).set(catalog.id, registered)
      }
    }
  }

  getSurfaces(): ReadonlyMap<string, SurfaceModel> {
    return this.processor.getSurfaces()
  }

  getSurface(surfaceId: string): SurfaceModel | undefined {
    return this.processor.getSurface(surfaceId)
  }

  /** Deletes one surface and cancels any pending agent calls belonging to it. */
  deleteSurface(surfaceId: string): void {
    this.processor.model.deleteSurface(surfaceId)
  }

  /** Deletes every active surface on this client. */
  clearSurfaces(): void {
    for (const surfaceId of [...this.processor.getSurfaces().keys()]) {
      this.processor.model.deleteSurface(surfaceId)
    }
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
    this.warnWithoutOutbound(messages)
    const outer = this.pendingErrors
    const raised: A2uiErrorPayload[] = []
    this.pendingErrors = raised
    let rejected: RendererErrorMessage[]
    try {
      rejected = this.processor.processMessagesWithErrors(messages, context)
    } finally {
      this.pendingErrors = outer
    }
    // The processor has already reported each rejected message, which it also
    // raised on the surface. The rest came from bindings these messages ran.
    const unmatched = [...rejected]
    for (const payload of raised) {
      const index = unmatched.findIndex((message) => isSameError(message, payload))
      if (index === -1) {
        this.reportError(payload)
      } else {
        unmatched.splice(index, 1)
      }
    }
    return rejected
  }

  /**
   * Like `processMessages`, but waits for every `callRendererFunction` in the
   * payload to run, and resolves with the `rendererFunctionResponse` of each.
   * Rejected messages are reported through `onError` and `onOutbound`, never thrown.
   */
  async processMessagesAsync(
    messages: A2uiInboundPayload,
    context?: ExecutionContext,
  ): Promise<RendererFunctionResponseMessage[]> {
    this.warnWithoutOutbound(messages)
    this.asyncRuns += 1
    try {
      const responses = await this.processor.processMessagesAsync(
        messages as Parameters<MessageProcessor['processMessagesAsync']>[0],
        context,
      )
      return responses as RendererFunctionResponseMessage[]
    } finally {
      this.asyncRuns -= 1
      queueMicrotask(() => {
        if (this.asyncRuns === 0) {
          this.handledErrors.length = 0
        }
      })
    }
  }

  private warnWithoutOutbound(messages: A2uiInboundPayload): void {
    if (!this.onOutbound && !this.warnedNoOutbound && carriesRendererFunctionCall(messages)) {
      this.warnedNoOutbound = true
      console.warn(
        '[a2ui-vue] Received callRendererFunction without an onOutbound handler: A2UI 1.0 requires a ' +
          'rendererFunctionResponse for every call, but this client has no way to send it to the agent.',
      )
    }
  }

  private flushDeferredErrors(): void {
    const deferred = this.deferredErrors
    this.deferredErrors = []
    if (this.disposed) {
      return
    }
    for (const payload of deferred) {
      const index = this.handledErrors.findIndex((message) => isSameError(message, payload))
      if (index === -1) {
        this.reportError(payload)
      } else {
        this.handledErrors.splice(index, 1)
      }
    }
  }

  getRendererCapabilities(options: A2uiCapabilitiesOptions = {}): RendererCapabilities {
    return getRendererCapabilities(this.processor, options)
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
  getRendererMetadata(options: A2uiRendererMetadataOptions = {}): A2uiRendererMetadata {
    const dataModel = this.getRendererDataModel(options)
    return {
      a2uiRendererCapabilities: this.getRendererCapabilities(options),
      ...(dataModel && { a2uiRendererDataModel: dataModel }),
    }
  }

  dispose(): void {
    this.disposed = true
    this.runtimeErrors.unsubscribe()
    for (const subscription of this.lifecycleSubscriptions) {
      subscription.unsubscribe()
    }
    for (const subscription of this.warningSubscriptions.values()) {
      subscription.unsubscribe()
    }
    this.warningSubscriptions.clear()
    this.processor.dispose()
  }

  private reportError(payload: A2uiErrorPayload): void {
    if (this.disposed) {
      return
    }
    const message = toErrorMessage(payload)
    this.onError?.(message)
    if (!this.onOutbound) {
      return
    }
    try {
      void Promise.resolve(this.onOutbound(message)).catch(() => {})
    } catch {
      // A failing transport must not break the binding or action that raised the error.
    }
  }
}

const v1Adapter = defaultVersionAdapterFactory.getAdapter(A2UI_PROTOCOL_VERSION)

/**
 * Routes `version: "1.0"` messages and rejects every other one. The default
 * registry would hand a message without a `version` to the 0.8 adapter and a
 * `v0.9` one to the 0.9 adapter, either of which can change a 1.0 surface.
 */
const v1OnlyAdapters: VersionAdapterResolver = {
  getAdapter(version) {
    if (version !== A2UI_PROTOCOL_VERSION) {
      throw new A2uiValidationError(`Unsupported A2UI version '${version}': this renderer speaks ${A2UI_PROTOCOL_VERSION} only.`)
    }
    return v1Adapter
  },
  resolveFromPayload(payload) {
    const item: unknown = Array.isArray(payload) ? payload[0] : payload
    const version = item && typeof item === 'object' ? (item as { version?: unknown }).version : undefined
    if (version !== A2UI_PROTOCOL_VERSION) {
      throw new A2uiValidationError(
        `Invalid A2UI message: 'version' must be '${A2UI_PROTOCOL_VERSION}', got ${JSON.stringify(version) ?? 'none'}.`,
      )
    }
    return v1Adapter
  },
}

function toValidationConfig(mode: A2uiValidationMode = 'relaxed'): ValidationConfig {
  const rules = mode === 'strict' ? STRICT_VALIDATION : mode === 'relaxed' ? RELAXED_VALIDATION : mode
  return { ...rules, targetVersion: A2UI_PROTOCOL_VERSION }
}

const VALIDATION_CODES = new Set(['VALIDATION_FAILED', 'UNALLOWED_PARENT', 'UNALLOWED_CHILD'])

/**
 * The `error` message of `renderer_to_agent.json`. It names a `functionCallId` or a `surfaceId`, never both,
 * and the three validation codes only come with a surface and a JSON Pointer `path`.
 */
function toErrorMessage(payload: A2uiErrorPayload): RendererErrorMessage {
  const { code, message, surfaceId = '', functionCallId } = payload
  if (functionCallId !== undefined) {
    // No validation shape names a call, so such a fault is an invalid function call.
    return {
      version: A2UI_PROTOCOL_VERSION,
      error: { code: VALIDATION_CODES.has(code) ? 'INVALID_FUNCTION_CALL' : code, message, functionCallId },
    }
  }
  if (VALIDATION_CODES.has(code)) {
    const path = normalizeJsonPointer(typeof payload.path === 'string' ? payload.path : undefined) ?? '/'
    return { version: A2UI_PROTOCOL_VERSION, error: { code, surfaceId, path, message } }
  }
  return { version: A2UI_PROTOCOL_VERSION, error: { code, message, surfaceId } }
}

/** Whether a message the processor handled is the one a surface raised: the same code, text and surface. */
function isSameError(message: RendererErrorMessage, payload: A2uiErrorPayload): boolean {
  const { error } = message
  return (
    error.code === payload.code &&
    error.message === payload.message &&
    ((error as { surfaceId?: string }).surfaceId ?? '') === (payload.surfaceId ?? '')
  )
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
