import { basicCatalog, ButtonApi, defineVueComponent, extendCatalog, TextFieldApi } from 'a2ui-vue'
import VueButton from '../custom/VueButton.vue'
import VueTextField from '../custom/VueTextField.vue'

export const vueCatalog = extendCatalog(basicCatalog, {
  components: [defineVueComponent(ButtonApi, VueButton), defineVueComponent(TextFieldApi, VueTextField)],
})

export type CatalogKind = 'official' | 'vue'
