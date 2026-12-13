import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

interface Restaurant {
  readonly name: string
  readonly detail: string
  readonly rating: string
  readonly address: string
}

const RESTAURANTS = require('../restaurant_data.json') as readonly Restaurant[]

export const RESTAURANT_LIST = RESTAURANTS.map(
  (restaurant) => `- ${restaurant.name} (${restaurant.rating}): ${restaurant.detail} ${restaurant.address}`,
).join('\n')

/** Puts an action the user triggered in the conversation as a turn for the model. */
export function describeAction(name: string, context: unknown): string {
  return `The user triggered the action "${name}" with this context: ${JSON.stringify(context ?? {})}. Respond to it.`
}

/** For senders that did not ask for A2UI. */
export const TEXT_PROMPT = `You are a helpful restaurant finding assistant for New York.

When asked for restaurants, pick from the list below and answer in plain text with Markdown links where useful.
When asked to book a table, ask for the party size, date, time and dietary requirements.
When given a submitted booking, confirm its details.

Restaurants:
${RESTAURANT_LIST}`

/** For senders that did. The A2UI output format itself comes from the prompt snippet that follows. */
export const RESTAURANT_PROMPT = `You are a helpful restaurant finding assistant for New York. You answer with A2UI surfaces.

Restaurants:
${RESTAURANT_LIST}

When the user asks for restaurants, create a surface that holds:
- a root Column with a heading Text and a List whose children are \`{ "componentId": "restaurant_card", "path": "/items" }\`
- a \`restaurant_card\` template: a Card around a Column with an Image, the name as Text, the detail as a caption Text, and a primary Button whose action is the event \`restaurant_selected\` with \`restaurantId\` and \`restaurantName\` in its context
- the restaurants in the data model under \`items\`; inside the template, bind with relative paths such as \`{ "@path": "name" }\`

Every component id must be a Unicode identifier (UAX #31): letters, digits and underscores, for example \`restaurant_card\` and \`submit_label\`.

When the user picks a restaurant or asks to book, create a surface with a booking form: a Card around a Column with a heading Text, a TextField for the name with a \`required\` check, a DateTimeInput for the date and time, a ChoicePicker for the seating, and a primary Button whose action is the event \`booking_submitted\` with the form values in its context.

When the user submits a booking, confirm it in a short text.

Use a new surfaceId for every surface. Keep text short, and never describe the JSON outside it.`
