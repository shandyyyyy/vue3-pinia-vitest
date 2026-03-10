import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import pinia from './stores'
import i18n from './locales'
import { setupDirectives } from './directives'

// 引入全局样式
import '@/assets/styles/global.scss'

// 创建应用实例
const app = createApp(App)

// 注册插件
app.use(router)
app.use(pinia)
app.use(i18n)

// 注册自定义指令
setupDirectives(app)

// 挂载应用
app.mount('#app')
