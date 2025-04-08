import 'vuetify/styles'
import 'material-design-icons-iconfont/dist/material-design-icons.css'
import 'leaflet/dist/leaflet.css'
import 'leaflet-geosearch/dist/geosearch.css'
import './assets/base.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import { aliases, md } from 'vuetify/iconsets/md'

import App from './App.vue'
import router from './router'

const customLight = {
  dark: false,
  colors: {
    'primary-dark': '#124D90',
  },
}

const customDark = {
  dark: true,
  colors: {
    'primary-dark': '#3D6CB3',
  },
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
})

const app = createApp(App)

app.use(vuetify)
app.use(createPinia())
app.use(router)

app.mount('#app')

// function buildApp(rootComponent) {
//   const app = createApp(rootComponent)
//
//   app.use(vuetify)
//   app.use(createPinia())
//   app.use(router)
//
//   app.mount('#app')
// }

// KeycloakService.initKeycloak(
//   () => buildApp(App),
//   () => buildApp(AlertView),
// )
