import { TextFieldApi, defineVueComponent } from 'a2ui-vue'
import VueTextField from './VueTextField.vue'

/** The official `TextField` API, drawn by a Vue component instead of the official element. */
export const vueTextField = defineVueComponent(TextFieldApi, VueTextField)
