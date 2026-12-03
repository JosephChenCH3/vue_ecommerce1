import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { defineRule, configure } from 'vee-validate'
import { required, email } from '@vee-validate/rules'
import { localize, setLocale } from '@vee-validate/i18n'
import zhTW from '@vee-validate/i18n/dist/locale/zh_TW.json'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import 'vue-loading-overlay/dist/css/index.css'

import App from './App.vue'
import router from './router'

// ---vee-validate---
defineRule('required', required)
defineRule('email', email)
configure({
  generateMessage: localize({ zh_TW: zhTW })
})
setLocale('zh_TW')
// ---vee-validate---

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
