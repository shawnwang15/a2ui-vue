import { readFileSync } from 'node:fs'

export interface Restaurant {
  readonly name: string
  readonly detail: string
  readonly imageUrl: string
  readonly rating: string
  readonly infoLink: string
  readonly address: string
}

const HOST = process.env['HOST'] ?? 'localhost'
const PORT = Number(process.env['PORT'] ?? 10002)
const BASE_URL = `http://${HOST}:${PORT}`

const rawData = readFileSync(new URL('../restaurant_data.json', import.meta.url), 'utf8').replaceAll(
  'http://localhost:10002',
  BASE_URL,
)

export const RESTAURANTS = JSON.parse(rawData) as readonly Restaurant[]

export const RESTAURANT_DATA_JSON = JSON.stringify(RESTAURANTS, null, 2)

export const RESTAURANT_LIST = RESTAURANTS.map(
  (restaurant) =>
    `- ${restaurant.name} (${restaurant.rating}): ${restaurant.detail} ${restaurant.address} — ${restaurant.infoLink}`,
).join('\n')

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/**
 * Turns a UI action from the restaurant surfaces into the query sentence the prompt rules expect,
 * matching the official restaurant_finder `buildUserQuery`.
 */
export function describeAction(name: string, context: unknown): string {
  const ctx = isRecord(context) ? context : {}
  if (name === 'book_restaurant') {
    const restaurantName = typeof ctx.restaurantName === 'string' ? ctx.restaurantName : 'Unknown Restaurant'
    const address = typeof ctx.address === 'string' ? ctx.address : 'Address not provided'
    const imageUrl = typeof ctx.imageUrl === 'string' ? ctx.imageUrl : ''
    return `USER_WANTS_TO_BOOK: ${restaurantName}, Address: ${address}, ImageURL: ${imageUrl}`
  }
  if (name === 'submit_booking') {
    const restaurantName = typeof ctx.restaurantName === 'string' ? ctx.restaurantName : 'Unknown Restaurant'
    const partySize = ctx.partySize !== undefined ? String(ctx.partySize) : 'Unknown Size'
    const reservationTime =
      typeof ctx.reservationTime === 'string' && ctx.reservationTime !== '' ? ctx.reservationTime : 'Unknown Time'
    const dietary = typeof ctx.dietary === 'string' && ctx.dietary !== '' ? ctx.dietary : 'None'
    const imageUrl = typeof ctx.imageUrl === 'string' ? ctx.imageUrl : ''
    return `User submitted a booking for ${restaurantName} for ${partySize} people at ${reservationTime} with dietary requirements: ${dietary}. The image URL is ${imageUrl}`
  }
  return `User submitted an event: ${name} with data: ${JSON.stringify(ctx)}`
}

/** For senders that did not ask for A2UI. */
export const TEXT_PROMPT = `You are a helpful restaurant finding assistant for New York.

When asked for restaurants, pick from the list below and answer in plain text with Markdown links where useful.
When asked to book a table, ask for the party size, date, time and dietary requirements.
When given a submitted booking, confirm its details.

Restaurants:
${RESTAURANT_LIST}`

export const ROLE_DESCRIPTION =
  'You are a helpful restaurant finding assistant for New York. Your final output MUST be an A2UI UI definition wrapped in `<a2ui-json>` and `</a2ui-json>` tags.'

export const UI_DESCRIPTION = `
-   If the query is for a list of restaurants, select matching restaurants from \`RESTAURANT_DATA\` below (default to 5 if no count is specified) and populate the \`updateDataModel\` message.
-   Every restaurant object in \`items\` MUST copy \`name\`, \`rating\`, \`detail\`, \`infoLink\`, \`imageUrl\`, and \`address\` verbatim from \`RESTAURANT_DATA\`. NEVER invent, omit, or modify \`imageUrl\` or \`infoLink\`.
-   If the number of restaurants is 5 or fewer, you MUST use the \`SINGLE_COLUMN_LIST_EXAMPLE\` template (\`items\` is a flat array of restaurant objects).
-   If the number of restaurants is more than 5, you MUST use the \`TWO_COLUMN_LIST_EXAMPLE\` template (\`items\` is an array of 2-restaurant pairs \`[leftRestaurant, rightRestaurant]\`).
-   If the query is to book a restaurant (e.g., "USER_WANTS_TO_BOOK..."), you MUST use the \`BOOKING_FORM_EXAMPLE\` template and populate \`title\`, \`address\`, \`restaurantName\`, and \`imageUrl\` from the query.
-   If the query is a booking submission (e.g., "User submitted a booking..."), you MUST use the \`CONFIRMATION_EXAMPLE\` template and populate \`title\`, \`bookingDetails\`, \`dietaryRequirements\`, and \`imageUrl\` from the query.
-   IMPORTANT: Always specify \`"path": "/"\` in \`updateDataModel\`, matching the templates.
-   IMPORTANT: Keep every component \`id\`, layout (\`Row\` / \`Column\` / \`Card\` / \`Divider\`), button label (\`Book Now\`, \`Submit Reservation\`), and event name (\`book_restaurant\`, \`submit_booking\`) identical to the chosen template; only change the values inside \`updateDataModel\`.

RESTAURANT_DATA:
${RESTAURANT_DATA_JSON}
`

/** For senders that advertise A2UI. The A2UI schema and template examples follow in `promptSnippet`. */
export const RESTAURANT_PROMPT = `${ROLE_DESCRIPTION}\n${UI_DESCRIPTION}`

/** The answer when no attempt produced valid A2UI. */
export const FALLBACK_TEXT =
  "I'm sorry, I'm having trouble generating the interface for that request right now. Please try again in a moment."

/** The follow-up query sent after a response failed validation. */
export function retryQuery(error: string, query: string): string {
  return `Your previous response was invalid. Validation failed: ${error}. You MUST generate a valid response that strictly follows the A2UI JSON SCHEMA. The response MUST be a JSON list of A2UI messages wrapped in '<a2ui-json>' and '</a2ui-json>' tags, copying the required template from the examples. Please retry the original request: '${query}'`
}
