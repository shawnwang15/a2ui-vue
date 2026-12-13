import { createRequire } from 'node:module'
import {
  A2uiError,
  A2uiGenerator,
  CatalogConfig,
  RendererToAgentMessageProcessor,
  readRendererCapabilities,
  type AgentToRendererMessage,
  type RendererToAgentMessage,
  type ResponsePart,
} from '@a2ui/agent'
import { basicCatalog } from '@a2ui/web_core/v1_0'
import { complete, hasModel } from './model'
import { RESTAURANT_LIST, RESTAURANT_PROMPT, TEXT_PROMPT, describeAction } from './promptBuilder'
import type { AgentMessage, Part } from './server'

const require = createRequire(import.meta.url)

const EXAMPLES = {
  list: require('../examples/1.0/restaurant-list.json') as AgentToRendererMessage[],
  detail: require('../examples/1.0/restaurant-detail.json') as AgentToRendererMessage[],
  booking: require('../examples/1.0/booking-form.json') as AgentToRendererMessage[],
}

const A2UI_MIME_TYPE = 'application/a2ui+json'
const CANNED_NOTE = '(Answered from the stored examples: set LLM_API_KEY to answer from a model.)'
const CANNED_TEXT = `Here are some restaurants in New York:\n\n${RESTAURANT_LIST}`

/** Builds the prompt for a renderer's capabilities, and checks what the model answers. */
const generator = new A2uiGenerator([new CatalogConfig(basicCatalog)])

/** Checks what the renderer sends against the v1.0 schema. */
const fromRenderer = new RendererToAgentMessageProcessor({
  catalogs: [basicCatalog],
  // Declining an action leaves it to the model, like any other turn.
  onAction: () => false,
})

function textPart(text: string): Part {
  return { kind: 'text', text }
}

function a2uiPart(messages: readonly AgentToRendererMessage[]): Part {
  return { kind: 'data', data: messages, metadata: { mimeType: A2UI_MIME_TYPE } }
}

/**
 * Parts `parseResponse` kept before it rejected the response.
 *
 * `withPartialResults` writes this onto whatever `A2uiError` was thrown, including
 * topology failures that are not `A2uiCompilationError`. The base class does not
 * declare the field.
 */
function partialResultsOf(error: unknown): readonly ResponsePart[] {
  if (!(error instanceof A2uiError) || !('partialResults' in error)) {
    return []
  }
  const partial: unknown = error.partialResults
  if (!Array.isArray(partial)) {
    return []
  }
  return partial.filter(
    (part): part is ResponsePart =>
      isRecord(part) &&
      ((part.type === 'text' && typeof part.text === 'string') ||
        (part.type === 'a2ui' && Array.isArray(part.a2ui))),
  )
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function toParts(
  parts: readonly {
    readonly type: string
    readonly text?: string
    readonly a2ui?: readonly AgentToRendererMessage[]
  }[],
): Part[] {
  return parts.flatMap((part) =>
    part.type === 'text' ? [textPart(part.text ?? '')] : part.a2ui ? [a2uiPart(part.a2ui)] : [],
  )
}

/** The stored example that fits the request, for when no model is configured. */
function canned(prompt: string): readonly AgentToRendererMessage[] {
  if (/booking_submitted/i.test(prompt)) {
    return []
  }
  if (/book|reserv|table/i.test(prompt)) {
    return EXAMPLES.booking
  }
  if (/restaurant_selected|detail|menu|review/i.test(prompt)) {
    return EXAMPLES.detail
  }
  return EXAMPLES.list
}

/** Turns one A2A message into the parts to send back. */
export async function answer(message: AgentMessage): Promise<Part[]> {
  const parts = [...(message.parts ?? [])]
  const outgoing: Part[] = []
  let prompt = parts.flatMap((part) => (part.kind === 'text' ? [part.text] : [])).join('\n')

  for (const part of parts) {
    if (part.kind !== 'data' || part.metadata.mimeType !== A2UI_MIME_TYPE) {
      continue
    }
    for (const sent of part.data as RendererToAgentMessage[]) {
      try {
        const { handled, replies } = await fromRenderer.processMessage(sent)
        if (replies.length > 0) {
          outgoing.push(a2uiPart(replies))
        }
        if (!handled && 'action' in sent) {
          prompt = describeAction(sent.action.name, sent.action.context)
        }
      } catch (error) {
        console.warn('[restaurant] Ignoring a message the renderer should not have sent.', error)
      }
    }
  }

  if (prompt.trim() === '') {
    prompt = 'Show me some restaurants'
  }

  // A sender that does not advertise A2UI gets plain text.
  const capabilities = readRendererCapabilities(message.metadata, '1.0')
  if (!capabilities) {
    return [textPart(hasModel() ? await complete(TEXT_PROMPT, prompt) : `${CANNED_TEXT}\n\n${CANNED_NOTE}`)]
  }
  if (!hasModel()) {
    const text = /booking_submitted/i.test(prompt) ? `Your booking is confirmed.\n\n${CANNED_NOTE}` : CANNED_NOTE
    return [...outgoing, textPart(text), a2uiPart(canned(prompt))]
  }

  const processor = generator.createProcessor(capabilities)
  try {
    const response = await complete(`${RESTAURANT_PROMPT}\n\n${processor.promptSnippet}`, prompt)
    return [...outgoing, ...toParts(processor.parseResponse(response))]
  } catch (error) {
    // Keep what the model got right: the parts before the one that failed.
    const partial = partialResultsOf(error)
    console.warn('[restaurant] The model wrote A2UI a renderer would reject.', error)
    return [...outgoing, ...toParts(partial)]
  }
}
