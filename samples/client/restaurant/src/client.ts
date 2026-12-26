import {
  A2AClient,
  a2uiDataPart,
  a2uiMessagesFrom,
  textFrom,
  textPart,
  type A2AMessage,
  type A2APart,
} from '@a2ui-vue-samples/shared'
import { A2uiClient, type A2uiOutboundMessage } from 'a2ui-vue'

/**
 * The agent's latest answer. The screen is the answer: every answer that creates surfaces replaces what was
 * shown before, so this only carries what the surfaces do not: the agent's plain text.
 */
export interface Reply {
  readonly id: string
  /** The agent's plain text. Empty when the answer only built surfaces. */
  readonly text: string
}

/** The A2UI messages of one agent answer. */
type Messages = ReturnType<typeof a2uiMessagesFrom>

const AGENT_URL = (import.meta.env.VITE_AGENT_URL as string | undefined) ?? '/a2a'

/** The renderer's protocol state: surfaces, data model, catalogs. */
export const client = new A2uiClient({
  // Actions and function calls go back to the agent over A2A.
  onOutbound: (message) => void agent.forward(message),
})

/** Sends the user's text to the agent and turns its answer into surfaces. */
export class RestaurantAgent {
  /** Called with every answer to a query or an action. */
  onReply: ((reply: Reply) => void) | undefined
  /** Reports whether an A2A request (text query or UI action) is in flight. */
  onBusyChange: ((busy: boolean) => void) | undefined
  /** Surfaces transport or renderer validation errors to the shell UI. */
  onError: ((message: string | undefined) => void) | undefined

  private readonly transport = new A2AClient(AGENT_URL)
  private contextId: string | undefined
  private pendingRequests = 0

  constructor(readonly client: A2uiClient) {}

  async send(text: string): Promise<void> {
    this.beginRequest()
    try {
      const result = await this.transport.sendMessage(this.message(textPart(text)))
      this.contextId = result.kind === 'message' ? undefined : result.contextId
      this.show(a2uiMessagesFrom(result), textFrom(result))
    } catch (error) {
      this.reportError(error)
    } finally {
      this.endRequest()
    }
  }

  /**
   * Forwards what the renderer emits: an action the user triggered, or a
   * function call only the agent can answer.
   */
  async forward(message: A2uiOutboundMessage): Promise<void> {
    // Only an action is the user asking for something new. Error reports and function calls happen behind the
    // screen: they neither show the loading state nor swap the page.
    if (!('action' in message)) {
      await this.relay(message)
      return
    }
    this.beginRequest()
    try {
      const result = await this.transport.sendMessage(this.message(a2uiDataPart([message])))
      if (result.kind !== 'message' && result.contextId) {
        this.contextId = result.contextId
      }
      this.show(a2uiMessagesFrom(result), textFrom(result))
    } catch (error) {
      console.error('[restaurant] The agent did not answer a renderer message.', error)
      this.reportError(error)
    } finally {
      this.endRequest()
    }
  }

  /** Sends a renderer message that is not an action, and applies whatever the agent answers to it. */
  private async relay(message: A2uiOutboundMessage): Promise<void> {
    try {
      const result = await this.transport.sendMessage(this.message(a2uiDataPart([message])))
      if (result.kind !== 'message' && result.contextId) {
        this.contextId = result.contextId
      }
      const answer = a2uiMessagesFrom(result)
      if (answer.length > 0) {
        this.apply(answer)
      }
    } catch (error) {
      console.warn('[restaurant] The agent did not take a renderer message.', error)
    }
  }

  private beginRequest(): void {
    this.pendingRequests += 1
    this.onError?.(undefined)
    if (this.pendingRequests === 1) {
      this.onBusyChange?.(true)
    }
  }

  private endRequest(): void {
    this.pendingRequests = Math.max(0, this.pendingRequests - 1)
    if (this.pendingRequests === 0) {
      this.onBusyChange?.(false)
    }
  }

  private reportError(error: unknown): void {
    const detail = error instanceof Error ? error.message : String(error)
    this.onError?.(detail)
  }

  private message(...parts: readonly A2APart[]): A2AMessage {
    return {
      role: 'user',
      parts,
      messageId: crypto.randomUUID(),
      contextId: this.contextId,
      // Tells the agent which A2UI version and catalogs this renderer supports, plus the data model of
      // every surface created with sendDataModel. One agent owns every surface here; with several,
      // pass { surfaceIds } so a data model only reaches the agent that created its surface.
      metadata: this.client.getRendererMetadata(),
    }
  }

  /** Shows the agent's answer to a query or an action. */
  private show(messages: Messages, text: string): void {
    const { errors, createdSurface } = this.apply(messages)
    if (messages.length === 0 && text === '' && errors.length === 0) {
      this.onError?.('The agent returned an empty response.')
    }
    // The plain text only explains an answer that built no screen, such as a failure.
    this.onReply?.({ id: crypto.randomUUID(), text: createdSurface ? '' : text })
  }

  /**
   * Applies the agent's A2UI messages. An answer that creates a surface is a new screen, so the surfaces of
   * the previous one go first (the agent never deletes them). This happens only once the answer is here, so a
   * failed request leaves what the user was looking at, and an answer that only updates a surface keeps it.
   */
  private apply(messages: Messages): {
    readonly errors: ReturnType<A2uiClient['processMessages']>
    readonly createdSurface: boolean
  } {
    const createdSurface = messages.some((message) => 'createSurface' in message)
    if (createdSurface) {
      this.clearSurfaces()
    }
    const errors = this.client.processMessages(messages)
    if (errors.length > 0) {
      for (const error of errors) {
        console.warn('[restaurant] The renderer rejected a message.', error)
      }
      this.onError?.(
        `The renderer rejected ${errors.length} message(s): ${errors.map((entry) => entry.error.message).join('; ')}`,
      )
    }
    return { errors, createdSurface }
  }

  private clearSurfaces(): void {
    const surfaceIds = [...this.client.getSurfaces().keys()]
    if (surfaceIds.length > 0) {
      this.client.processMessages(
        surfaceIds.map((surfaceId) => ({ version: '1.0' as const, deleteSurface: { surfaceId } })),
      )
    }
  }
}

export const agent = new RestaurantAgent(client)
