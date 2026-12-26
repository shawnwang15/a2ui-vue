import { readFileSync } from 'node:fs'
import {
  A2uiGenerator,
  CatalogConfig,
  DirectJsonFormatFactory,
  RendererToAgentMessageProcessor,
  readRendererCapabilities,
  type AgentToRendererMessage,
  type RendererToAgentMessage,
  type ResponsePart,
} from '@a2ui/agent'
import { basicCatalog } from '@a2ui/web_core/v1_0'
import { complete, hasModel, type ChatTurn } from './model'
import {
  FALLBACK_TEXT,
  RESTAURANTS,
  RESTAURANT_LIST,
  RESTAURANT_PROMPT,
  TEXT_PROMPT,
  describeAction,
  retryQuery,
  type Restaurant,
} from './promptBuilder'
import type { AgentMessage, Part } from './server'

const TEMPLATE_FILES = [
  ['SINGLE_COLUMN_LIST_EXAMPLE', 'single_column_list.json'],
  ['TWO_COLUMN_LIST_EXAMPLE', 'two_column_list.json'],
  ['BOOKING_FORM_EXAMPLE', 'booking_form.json'],
  ['CONFIRMATION_EXAMPLE', 'confirmation.json'],
] as const

function readExampleText(fileName: string): string {
  return readFileSync(new URL(`../examples/1.0/${fileName}`, import.meta.url), 'utf8').trim()
}

function readExampleMessages(fileName: string): AgentToRendererMessage[] {
  return JSON.parse(readExampleText(fileName)) as AgentToRendererMessage[]
}

const EXAMPLES = {
  singleColumnList: readExampleMessages('single_column_list.json'),
  twoColumnList: readExampleMessages('two_column_list.json'),
  bookingForm: readExampleMessages('booking_form.json'),
  confirmation: readExampleMessages('confirmation.json'),
}

const CATALOG_EXAMPLES = TEMPLATE_FILES.map(
  ([blockName, fileName]) =>
    `---BEGIN ${blockName}---\n<a2ui-json>\n${readExampleText(fileName)}\n</a2ui-json>\n---END ${blockName}---`,
).join('\n\n')

const A2UI_MIME_TYPE = 'application/a2ui+json'
const CANNED_NOTE = '(Answered from the stored examples: set LLM_API_KEY to answer from a model.)'
const CANNED_TEXT = `Here are some restaurants in New York:\n\n${RESTAURANT_LIST}`
const MAX_ATTEMPTS = 2

const RESTAURANTS_BY_NAME = new Map<string, Restaurant>(
  RESTAURANTS.map((restaurant) => [restaurant.name.toLowerCase(), restaurant]),
)
const KNOWN_IMAGE_URLS = new Set<string>(RESTAURANTS.map((restaurant) => restaurant.imageUrl))

/** Builds the Direct JSON prompt with official templates, and validates what the model answers. */
const generator = new A2uiGenerator(
  [new CatalogConfig(basicCatalog)],
  { [basicCatalog.id]: CATALOG_EXAMPLES },
  new DirectJsonFormatFactory(),
)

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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function repairRestaurantItem(item: unknown): unknown {
  if (!isRecord(item) || typeof item.name !== 'string') {
    return item
  }
  const match = RESTAURANTS_BY_NAME.get(item.name.trim().toLowerCase())
  if (!match) {
    return item
  }
  return {
    ...item,
    imageUrl: typeof item.imageUrl === 'string' && KNOWN_IMAGE_URLS.has(item.imageUrl) ? item.imageUrl : match.imageUrl,
    infoLink: typeof item.infoLink === 'string' && item.infoLink.trim() !== '' ? item.infoLink : match.infoLink,
    address: typeof item.address === 'string' && item.address.trim() !== '' ? item.address : match.address,
  }
}

/** Restores real restaurant URLs in `updateDataModel` if the model altered or omitted them. */
function repairRestaurantData(messages: readonly AgentToRendererMessage[]): AgentToRendererMessage[] {
  return messages.map((message) => {
    if (!('updateDataModel' in message) || !isRecord(message.updateDataModel.value)) {
      return message
    }
    const value: Record<string, unknown> = { ...message.updateDataModel.value }

    if (Array.isArray(value.items)) {
      value.items = value.items.map((entry) =>
        Array.isArray(entry) ? entry.map((sub) => repairRestaurantItem(sub)) : repairRestaurantItem(entry),
      )
    }

    const candidateName =
      typeof value.restaurantName === 'string'
        ? value.restaurantName
        : typeof value.title === 'string'
          ? value.title.replace(/^(?:Book a Table at|Booking at)\s+/i, '')
          : undefined
    if (candidateName) {
      const match = RESTAURANTS_BY_NAME.get(candidateName.trim().toLowerCase())
      if (match && (typeof value.imageUrl !== 'string' || !KNOWN_IMAGE_URLS.has(value.imageUrl))) {
        value.imageUrl = match.imageUrl
      }
      if (
        match &&
        'address' in value &&
        (typeof value.address !== 'string' || value.address.trim() === '' || value.address.includes('['))
      ) {
        value.address = match.address
      }
    }

    return {
      ...message,
      updateDataModel: {
        ...message.updateDataModel,
        value,
      },
    }
  })
}

function withDataModelValue(
  template: readonly AgentToRendererMessage[],
  value: Record<string, unknown>,
): AgentToRendererMessage[] {
  const cloned = structuredClone(template) as AgentToRendererMessage[]
  return cloned.map((message) =>
    'updateDataModel' in message
      ? {
          ...message,
          updateDataModel: {
            ...message.updateDataModel,
            path: '/',
            value,
          },
        }
      : message,
  )
}

function pairRestaurants(items: readonly Restaurant[]): (readonly Restaurant[])[] {
  const pairs: (readonly Restaurant[])[] = []
  for (let index = 0; index < items.length; index += 2) {
    pairs.push(items.slice(index, index + 2))
  }
  return pairs
}

function requestedCount(prompt: string): number {
  const match = /\b(\d+)\b/.exec(prompt)
  if (!match) {
    return 5
  }
  const parsed = Number(match[1])
  return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, RESTAURANTS.length) : 5
}

/** The stored example that fits the request, populated with real restaurant data when no model is configured. */
function canned(actionName: string | undefined, actionContext: unknown, prompt: string): AgentToRendererMessage[] {
  const ctx = isRecord(actionContext) ? actionContext : {}

  if (actionName === 'submit_booking') {
    const restaurantName = typeof ctx.restaurantName === 'string' ? ctx.restaurantName : RESTAURANTS[0].name
    const partySize = ctx.partySize !== undefined && String(ctx.partySize) !== '' ? String(ctx.partySize) : '2'
    const reservationTime =
      typeof ctx.reservationTime === 'string' && ctx.reservationTime !== '' ? ctx.reservationTime : '7:00 PM'
    const dietary = typeof ctx.dietary === 'string' && ctx.dietary !== '' ? ctx.dietary : 'None'
    const fallbackMatch = RESTAURANTS_BY_NAME.get(restaurantName.toLowerCase()) ?? RESTAURANTS[0]
    const imageUrl = typeof ctx.imageUrl === 'string' && ctx.imageUrl !== '' ? ctx.imageUrl : fallbackMatch.imageUrl

    return withDataModelValue(EXAMPLES.confirmation, {
      title: `Booking at ${restaurantName}`,
      bookingDetails: `${partySize} people at ${reservationTime}`,
      dietaryRequirements: `Dietary Requirements: ${dietary}`,
      imageUrl,
    })
  }

  if (actionName === 'book_restaurant' || (!actionName && /\b(book|reserve|reservation)\b/i.test(prompt))) {
    const fallback = RESTAURANTS[0]
    const restaurantName = typeof ctx.restaurantName === 'string' ? ctx.restaurantName : fallback.name
    const matched = RESTAURANTS_BY_NAME.get(restaurantName.toLowerCase()) ?? fallback
    const address = typeof ctx.address === 'string' && ctx.address !== '' ? ctx.address : matched.address
    const imageUrl = typeof ctx.imageUrl === 'string' && ctx.imageUrl !== '' ? ctx.imageUrl : matched.imageUrl

    return withDataModelValue(EXAMPLES.bookingForm, {
      title: `Book a Table at ${restaurantName}`,
      address,
      restaurantName,
      partySize: '2',
      reservationTime: '',
      dietary: '',
      imageUrl,
    })
  }

  const count = requestedCount(prompt)
  const items = RESTAURANTS.slice(0, count)
  if (items.length > 5) {
    return withDataModelValue(EXAMPLES.twoColumnList, {
      title: `Top ${items.length} Chinese Restaurants in New York`,
      items: pairRestaurants(items),
    })
  }

  return withDataModelValue(EXAMPLES.singleColumnList, {
    title: `Top ${items.length} Chinese Restaurants in New York`,
    items,
  })
}

function toParts(parts: readonly ResponsePart[]): Part[] {
  return parts.flatMap((part) => {
    if (part.type === 'text') {
      return part.text.trim() ? [textPart(part.text)] : []
    }
    if (part.type === 'a2ui' && part.a2ui.length > 0) {
      return [a2uiPart(repairRestaurantData(part.a2ui))]
    }
    return []
  })
}

/** Turns one A2A message into the parts to send back. */
export async function answer(message: AgentMessage): Promise<Part[]> {
  const parts = [...(message.parts ?? [])]
  const outgoing: Part[] = []
  let prompt = parts.flatMap((part) => (part.kind === 'text' ? [part.text] : [])).join('\n')
  const typedText = prompt.trim() !== ''
  let actionName: string | undefined
  let actionContext: unknown
  let sawRendererMessage = false

  for (const part of parts) {
    if (part.kind !== 'data' || part.metadata.mimeType !== A2UI_MIME_TYPE) {
      continue
    }
    for (const sent of part.data as RendererToAgentMessage[]) {
      sawRendererMessage = true
      try {
        const { handled, replies } = await fromRenderer.processMessage(sent)
        if (replies.length > 0) {
          outgoing.push(a2uiPart(replies))
        }
        if (!handled && 'action' in sent) {
          actionName = sent.action.name
          actionContext = sent.action.context
          prompt = describeAction(sent.action.name, sent.action.context)
        }
      } catch (error) {
        console.warn('[restaurant] Ignoring a message the renderer should not have sent.', error)
      }
    }
  }

  // Error reports and function results carry no request. Answering them with a new screen would replace
  // the one the user is looking at, so only what the processor replied (if anything) goes back.
  if (sawRendererMessage && !typedText && actionName === undefined) {
    return outgoing
  }

  if (prompt.trim() === '') {
    prompt = 'Top 5 Chinese restaurants in New York.'
  }

  // A sender that does not advertise A2UI gets plain text.
  const capabilities = readRendererCapabilities(message.metadata, '1.0')
  if (!capabilities) {
    return [textPart(hasModel() ? await complete(TEXT_PROMPT, prompt) : `${CANNED_TEXT}\n\n${CANNED_NOTE}`)]
  }
  if (!hasModel()) {
    return [...outgoing, textPart(CANNED_NOTE), a2uiPart(canned(actionName, actionContext, prompt))]
  }

  const processor = generator.createProcessor(capabilities)
  const systemPrompt = `${RESTAURANT_PROMPT}\n\n${processor.promptSnippet}`
  let turns: ChatTurn[] = [{ role: 'user', content: prompt }]

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    let rawResponse: string | undefined
    try {
      rawResponse = await complete(systemPrompt, turns)
      const parsed = processor.parseResponse(rawResponse)
      if (!parsed.some((part) => part.type === 'a2ui' && part.a2ui.length > 0)) {
        throw new Error('The response contains no A2UI messages.')
      }
      return [...outgoing, ...toParts(parsed)]
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error)
      console.warn(`[restaurant] A2UI generation attempt ${attempt + 1}/${MAX_ATTEMPTS} failed: ${detail}`)
      const followUp = retryQuery(detail, prompt)
      turns = rawResponse
        ? [
            { role: 'user', content: prompt },
            { role: 'assistant', content: rawResponse },
            { role: 'user', content: followUp },
          ]
        : [{ role: 'user', content: followUp }]
    }
  }

  console.error('[restaurant] Max retries exhausted. Returning text fallback.')
  return [...outgoing, textPart(FALLBACK_TEXT)]
}
