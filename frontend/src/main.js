import 'vuetify/styles'
import 'leaflet/dist/leaflet.css'
import 'leaflet-geosearch/dist/geosearch.css'
import '@fortawesome/fontawesome-free/css/all.css'
import 'leaflet.awesome-markers/dist/leaflet.awesome-markers.css'
import './assets/base.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import { VIconBtn } from 'vuetify/labs/components'

import DayJsAdapter from '@date-io/dayjs'
import en from 'dayjs/locale/en'

import App from './App.vue'
import router from './router'

const customLight = {
  dark: false,
  colors: {},
}

const customDark = {
  dark: true,
  colors: {},
}

const vuetify = createVuetify({
  theme: {
    defaultTheme: 'dark',
    variations: {
      colors: ['primary', 'secondary', 'surface', 'surface-variant'],
      lighten: 2,
      darken: 2,
    },
    themes: {
      light: customLight,
      dark: customDark,
    },
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  components: {
    VIconBtn,
  },
  date: {
    adapter: DayJsAdapter,
    locale: { en },
  },
})

const pinia = createPinia()

export function buildApp(rootComponent, includeRouter = false, props = {}) {
  const app = createApp(rootComponent, props)

  app.use(vuetify)
  app.use(pinia)
  if (includeRouter) app.use(router)

  return app
}

buildApp(App, true).mount('#app')
