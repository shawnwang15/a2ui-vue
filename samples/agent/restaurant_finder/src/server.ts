import { randomUUID } from 'node:crypto'
import type { Request, Response } from 'express'

/** What the agent sends back for one A2A message. */
export type Part =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'data'; readonly data: readonly unknown[]; readonly metadata: { readonly mimeType: string } }

/** The `message` of an A2A `message/send` request, as far as this agent reads it. */
export interface AgentMessage {
  readonly parts?: readonly Part[]
  readonly contextId?: string
  readonly metadata?: Readonly<Record<string, unknown>>
}

/** Answers one message, from a model or from the stored examples. */
export type Answerer = (message: AgentMessage) => Promise<readonly Part[]>

const A2UI_EXTENSION_URI = 'https://a2ui.org/a2a-extension/a2ui/v1.0'
const BASIC_CATALOG_ID = 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json'

/** What a renderer reads to learn where the agent is and what it may send. */
export function createAgentCard() {
  return {
    name: 'Restaurant Agent',
    description: 'This agent helps find restaurants based on user criteria.',
    url: '/',
    version: '1.0.0',
    protocolVersion: '0.3.0',
    defaultInputModes: [{ mimeType: 'text/plain' }],
    defaultOutputModes: [{ mimeType: 'text/plain' }, { mimeType: 'application/a2ui+json' }],
    capabilities: {
      streaming: false,
      extensions: [
        {
          uri: A2UI_EXTENSION_URI,
          description: 'Sends A2UI 1.0 surfaces.',
          required: false,
          params: { supportedCatalogIds: [BASIC_CATALOG_ID] },
        },
      ],
    },
    skills: [
      {
        id: 'find_restaurants',
        name: 'Find restaurants',
        description: 'Finds restaurants by cuisine and location, and takes bookings.',
        tags: ['restaurant', 'finder'],
        examples: ['Top 5 Chinese restaurants in New York'],
      },
    ],
  }
}

interface RpcRequest {
  readonly jsonrpc?: string
  readonly id?: string | number | null
  readonly method?: string
  readonly params?: { readonly message?: AgentMessage }
}

/** Handles one JSON-RPC request: this agent implements `message/send` only. */
export async function handleRequest(request: Request, response: Response, answer: Answerer): Promise<void> {
  const body = (request.body ?? {}) as RpcRequest
  const reply = (payload: Record<string, unknown>) => response.json({ jsonrpc: '2.0', id: body.id ?? null, ...payload })

  if (body.method !== 'message/send') {
    reply({ error: { code: -32601, message: `Unsupported method: ${body.method ?? 'none'}` } })
    return
  }
  const message = body.params?.message
  if (!message) {
    reply({ error: { code: -32602, message: 'params.message is required' } })
    return
  }

  try {
    const parts = await answer(message)
    const taskId = randomUUID()
    const contextId = message.contextId ?? randomUUID()
    reply({
      result: {
        id: taskId,
        contextId,
        kind: 'task',
        status: {
          state: 'completed',
          timestamp: new Date().toISOString(),
          message: { kind: 'message', messageId: randomUUID(), role: 'agent', taskId, contextId, parts },
        },
      },
    })
  } catch (error) {
    console.error('[restaurant] The agent failed to answer.', error)
    reply({ error: { code: -32603, message: 'Internal error' } })
  }
}
