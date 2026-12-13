import { z } from 'zod'
import { dynamicString } from 'a2ui-vue'

export const EXTRA_CATALOG_ID = 'https://example.com/a2ui-vue/gallery/extra-catalog.json'

/** A component the basic catalog does not have, so it needs an API of its own. */
export const BadgeApi = {
  name: 'Badge',
  schema: z
    .object({
      text: dynamicString(),
      tone: z.enum(['neutral', 'accent']).optional(),
    })
    .strict(),
}
