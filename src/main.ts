import { createPinia } from 'pinia'
import { createApp } from 'vue'

import './styles/main.css'
import App from './App.vue'
import { useTheme } from './composables/useTheme.ts'
import router from './router'

useTheme()

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
