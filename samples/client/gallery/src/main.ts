import { createApp } from 'vue'
import { basicCatalog, createA2ui, createVueCatalog } from 'a2ui-vue'
import 'material-icons/iconfont/filled.css'
import App from './App.vue'
import { EXTRA_CATALOG_ID, vueBadge } from './badge'
import { push } from './log'
import './styles.css'

const app = createApp(App)
app.use(
  createA2ui({
    // The official basic catalog, plus a catalog of its own that adds one component.
    catalogs: [basicCatalog, createVueCatalog({ id: EXTRA_CATALOG_ID, components: [vueBadge] })],
    // Nothing leaves for an agent here, so the gallery only keeps a log of it.
    onOutbound: (message) => push(message),
  }),
)
app.mount('#app')
