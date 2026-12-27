import { z } from 'zod'
import { defineVueComponent, dynamicString } from 'a2ui-vue'
import VueStatCard from './VueStatCard.vue'

/** A component the basic catalog does not have, so it needs an API of its own. */
export const StatCardApi = {
  name: 'StatCard',
  schema: z
    .object({
      title: dynamicString(),
      value: dynamicString(),
      trend: z.enum(['up', 'down', 'flat']).optional(),
      weight: z.number().optional(),
    })
    .strict(),
}

export const vueStatCard = defineVueComponent(StatCardApi, VueStatCard)
