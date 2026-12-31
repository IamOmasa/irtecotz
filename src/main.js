import { ViteSSG } from 'vite-ssg'
import { createMemoryHistory } from 'vue-router'
import App from './App.vue'
import routes from './routes'
import '@fontsource/alegreya-sans/latin-400.css'
import '@fontsource/alegreya-sans/latin-500.css'
import '@fontsource/alegreya-sans/latin-700.css'
import '@fontsource/alegreya-sans/latin-800.css'
import './style.css'

export const createApp = ViteSSG(App, {
  routes,
  ...(import.meta.env.VITE_PREVIEW ? { history: createMemoryHistory() } : {}),
  scrollBehavior: (to, from, saved) => saved || (to.hash ? { el: to.hash } : { top: 0 }),
})
