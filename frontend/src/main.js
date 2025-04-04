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

const customDark = {
  dark: true,
  colors: {
    'primary-dark': '#3d6cb3',
  },
}

const vuetify = createVuetify({
  theme: {
    defaultTheme: 'customDark',
    themes: {
      customDark,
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
