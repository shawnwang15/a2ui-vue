import { defineVueComponent } from 'a2ui-vue'
import Badge from './Badge.vue'
import { BadgeApi } from './badgeApi'

export { EXTRA_CATALOG_ID } from './badgeApi'

/** The official way to add a component: pair its API with the Vue component that draws it. */
export const vueBadge = defineVueComponent(BadgeApi, Badge)
