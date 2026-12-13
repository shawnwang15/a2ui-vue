import { createApp } from 'vue'
import { createA2ui } from 'a2ui-vue'
import App from './App.vue'
import { client } from './client'

const app = createApp(App)
app.use(createA2ui({ client }))
app.mount('#app')
