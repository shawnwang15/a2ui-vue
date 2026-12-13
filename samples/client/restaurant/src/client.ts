import {
  A2AClient,
  a2uiDataPart,
  a2uiMessagesFrom,
  textFrom,
  textPart,
  type A2AMessage,
  type A2APart,
} from '@a2ui-vue-samples/shared'
import { A2uiClient, type A2uiOutboundMessage, type A2uiInboundPayload } from 'a2ui-vue'

/** One exchange with the agent, as the shell shows it. */
export interface Turn {
  readonly id: string
  /** What the user typed, empty when the agent answered an action. */
  readonly prompt: string
  /** The agent's plain text. */
  readonly text: string
  /** The surfaces this exchange created. */
  readonly surfaceIds: readonly string[]
}

const AGENT_URL = (import.meta.env.VITE_AGENT_URL as string | undefined) ?? '/a2a'

/** The renderer's protocol state: surfaces, data model, catalogs. */
export const client = new A2uiClient({
  // Actions and function calls go back to the agent over A2A.
  onOutbound: (message) => void agent.forward(message),
})

/** Sends the user's text to the agent and turns its answer into surfaces. */
export class RestaurantAgent {
  /** Called whenever the agent's answer adds a turn to the conversation. */
  onTurn: ((turn: Turn) => void) | undefined

  private readonly transport = new A2AClient(AGENT_URL)
  private contextId: string | undefined

  constructor(readonly client: A2uiClient) {}

  async send(text: string): Promise<Turn | undefined> {
    const result = await this.transport.sendMessage(this.message(textPart(text)))
    this.contextId = result.kind === 'message' ? undefined : result.contextId
    return this.show(text, a2uiMessagesFrom(result), textFrom(result))
  }

  /**
   * Forwards what the renderer emits: an action the user triggered, or a
   * function call only the agent can answer.
   */
  async forward(message: A2uiOutboundMessage): Promise<void> {
    try {
      const result = await this.transport.sendMessage(this.message(a2uiDataPart([message])))
      const turn = this.show('', a2uiMessagesFrom(result), textFrom(result))
      if (turn) {
        this.onTurn?.(turn)
      }
    } catch (error) {
      console.error('[restaurant] The agent did not answer a renderer message.', error)
    }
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

  /** Applies the agent's A2UI messages and reports what they added. */
  private show(prompt: string, messages: A2uiInboundPayload, text: string): Turn | undefined {
    const known = new Set(this.client.getSurfaces().keys())
    for (const error of this.client.processMessages(messages)) {
      console.warn('[restaurant] The renderer rejected a message.', error)
    }
    const surfaceIds = [...this.client.getSurfaces().keys()].filter((surfaceId) => !known.has(surfaceId))
    if (surfaceIds.length === 0 && text === '') {
      return undefined
    }
    return { id: crypto.randomUUID(), prompt, text, surfaceIds }
  }
}

export const agent = new RestaurantAgent(client)
