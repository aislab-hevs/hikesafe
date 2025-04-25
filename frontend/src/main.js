import 'vuetify/styles'
import 'material-design-icons-iconfont/dist/material-design-icons.css'
import 'leaflet/dist/leaflet.css'
import 'leaflet-geosearch/dist/geosearch.css'
import '@fortawesome/fontawesome-free/css/all.css'
import 'leaflet.awesome-markers/dist/leaflet.awesome-markers.css'
import './assets/base.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import { aliases, md } from 'vuetify/iconsets/md'
import { VIconBtn } from 'vuetify/labs/components'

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
      colors: ['primary', 'secondary', 'surface-variant'],
      lighten: 2,
      darken: 2,
    },
    themes: {
      light: customLight,
      dark: customDark,
    },
  },
  icons: {
    defaultSet: 'md',
    aliases,
    sets: { md },
  },
  components: {
    VIconBtn,
  },
})

export function buildApp(rootComponent, includeRouter = false) {
  const app = createApp(rootComponent)

  app.use(vuetify)
  app.use(createPinia())
  if (includeRouter) app.use(router)

  return app
}

buildApp(App, true).mount('#app')
