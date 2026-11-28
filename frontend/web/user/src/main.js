import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css'
import './styles/ardot.css'
import './styles/global.css'
import App from './App.vue'
import router from './router'

async function bootstrap() {
  if (import.meta.env.VITE_USE_MOCK === 'true') {
    const { startMock } = await import('./mocks')
    await startMock()
  }

  const app = createApp(App)
  const pinia = createPinia()
  pinia.use(piniaPluginPersistedstate)

  for (const [name, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(name, component)
  }

  app.use(pinia)
  app.use(router)
  app.use(ElementPlus)
  app.mount('#app')
}

bootstrap()
