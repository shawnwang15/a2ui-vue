/** The A2A extension that carries A2UI 1.0, as the A2UI extension specification names it. */
export const A2UI_A2A_EXTENSION_URI = 'https://a2ui.org/a2a-extension/a2ui/v1.0'

export interface A2AAgentCard {
  readonly name: string
  readonly description?: string
  /** Path or URL the agent answers JSON-RPC requests on. */
  readonly url: string
  readonly capabilities?: {
    readonly extensions?: readonly { readonly uri: string; readonly params?: unknown }[]
  }
}

export type A2APart =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'data'; readonly data: unknown; readonly metadata?: { readonly mimeType?: string } }

export interface A2AMessage {
  readonly role: 'user'
  readonly parts: readonly A2APart[]
  readonly messageId: string
  /** Ties the message to the conversation it belongs to. */
  readonly contextId?: string
  readonly metadata?: Readonly<Record<string, unknown>>
}

/** What an agent answers to `message/send`: a task, or a plain message. */
export type A2AResult =
  | {
      readonly kind?: 'task'
      readonly id: string
      readonly contextId: string
      readonly status: { readonly state: string; readonly message?: { readonly parts?: readonly A2APart[] } }
      readonly artifacts?: readonly { readonly parts: readonly A2APart[] }[]
    }
  | { readonly kind: 'message'; readonly parts: readonly A2APart[] }

async function fetchAgentCard(baseUrl: URL): Promise<A2AAgentCard> {
  // A2A 0.3 serves `agent-card.json`; earlier versions only `agent.json`.
  for (const path of ['/.well-known/agent-card.json', '/.well-known/agent.json']) {
    const response = await fetch(under(baseUrl, path))
    if (response.ok) {
      return response.json()
    }
  }
  throw new Error(`No agent card at ${baseUrl}. Is the agent running?`)
}

/** Resolves an agent's path below `base`, which may itself sit below a proxy prefix. */
function under(base: URL, path: string): URL {
  if (/^https?:\/\//.test(path)) {
    return new URL(path)
  }
  return new URL(`${base.href.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`)
}

/** Speaks A2A `message/send` over JSON-RPC 2.0, with the A2UI extension activated. */
export class A2AClient {
  private card: Promise<A2AAgentCard> | undefined
  private readonly baseUrl: URL

  constructor(baseUrl: string) {
    this.baseUrl = new URL(baseUrl, globalThis.location?.href)
  }

  agentCard(): Promise<A2AAgentCard> {
    this.card ??= fetchAgentCard(this.baseUrl)
    return this.card
  }

  async sendMessage(message: A2AMessage, signal?: AbortSignal): Promise<A2AResult> {
    const card = await this.agentCard()
    const response = await fetch(under(this.baseUrl, card.url), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-A2A-Extensions': A2UI_A2A_EXTENSION_URI,
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: message.messageId,
        method: 'message/send',
        params: { message },
      }),
      signal,
    })
    const body: any = await response.json().catch(() => undefined)
    if (!response.ok) {
      throw new Error(`The agent answered ${response.status}.`)
    }
    if (!body?.result) {
      throw new Error(body?.error?.message ?? 'The agent sent no result.')
    }
    return body.result
  }
}
