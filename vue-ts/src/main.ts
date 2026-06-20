import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { VueQueryPlugin } from '@tanstack/vue-query'
import router from './routes/routes.ts'

createApp(App)
              .use(router)
              .use(VueQueryPlugin)
              .mount('#app')
