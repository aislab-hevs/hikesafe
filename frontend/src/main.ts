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

import en from '@/translations/en.ts'
import de from '@/translations/de.ts'

import DayJsAdapter from '@date-io/dayjs'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import enDayJs from 'dayjs/locale/en'
import proj4 from 'proj4'

import App from './App.vue'
import router from './router'
import { createI18n, useI18n } from 'vue-i18n'
import { supportedLanguages } from '@/translations/general.ts'
import { readLocalStorage } from '@/composables/useSettings.ts'
import { createVueI18nAdapter } from 'vuetify/locale/adapters/vue-i18n'
import EchartsUtils from '@/lib/echarts-utils.ts'

dayjs.extend(utc)
dayjs.extend(localizedFormat)

EchartsUtils.registerComponents()

proj4.defs(
  'EPSG:2056',
  '+proj=somerc +lat_0=46.9524055555556 +lon_0=7.43958333333333 +k_0=1 +x_0=2600000 +y_0=1200000 +ellps=bessel +towgs84=674.374,15.056,405.346,0,0,0,0 +units=m +no_defs +type=crs',
)

const i18n = createI18n({
  legacy: false,
  locale:
    readLocalStorage('language', 'en', true) ??
    (supportedLanguages.includes(navigator.language) ? navigator.language : supportedLanguages[0]),
  fallbackLocale: 'en',
  messages: { en, de },
})

const customLight = { dark: false, colors: {} }
const customDark = { dark: true, colors: {} }

const vuetify = createVuetify({
  theme: {
    defaultTheme: readLocalStorage('theme', 'dark', true),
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
  defaults: {
    VTextField: { variant: 'outlined', density: 'compact' },
    VSelect: { variant: 'outlined', density: 'compact' },
    VNumberInput: { variant: 'outlined', density: 'compact' },
    VTextarea: { variant: 'outlined', density: 'compact' },
    VCheckbox: {
      class: 'custom-checkbox',
      color: 'primary',
      density: 'compact',
      hideDetails: true,
    },
    VBtn: { class: 'uppercase-button' },
    VChip: { class: 'unselectable' },
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  date: {
    adapter: DayJsAdapter,
    locale: { enDayJs },
  },
  locale: {
    adapter: createVueI18nAdapter({ i18n, useI18n }),
  },
})

const pinia = createPinia()
const app = createApp(App)

app.use(i18n)
app.use(vuetify)
app.use(pinia)
app.use(router)

app.mount('#app')
