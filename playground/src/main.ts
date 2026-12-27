import { createApp } from 'vue'
import { A2UI_CONTEXT_KEY, injectBasicCatalogStyles, installMarkdown } from 'a2ui-vue'
import 'material-icons/iconfont/filled.css'
import App from './App.vue'
import { runtimeContext, startRuntime } from './runtime'
import './styles.css'

startRuntime()
installMarkdown()
injectBasicCatalogStyles()

const app = createApp(App)
app.use({
  install(application) {
    application.provide(A2UI_CONTEXT_KEY, runtimeContext)
  },
})
app.mount('#app')
