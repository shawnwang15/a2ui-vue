import { createApp } from 'vue'
import { createA2ui, installMarkdown } from 'a2ui-vue'
import App from './App.vue'
import { client } from './client'
import { restaurantTheme } from './theme'

installMarkdown()

const app = createApp(App)
app.use(createA2ui({ client, theme: restaurantTheme }))
app.mount('#app')
