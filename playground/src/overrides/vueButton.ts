import { ButtonApi, defineVueComponent } from 'a2ui-vue'
import VueButton from './VueButton.vue'

/** The official `Button` API, drawn by a Vue component instead of the official element. */
export const vueButton = defineVueComponent(ButtonApi, VueButton)
