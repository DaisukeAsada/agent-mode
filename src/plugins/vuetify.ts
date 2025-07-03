// Vuetifyプラグイン初期化
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  theme: {
    defaultTheme: 'userTheme',
    themes: {
      userTheme: {
        dark: false,
        colors: {
          primary: '#1976d2', // ブルー
          secondary: '#424242',
          accent: '#82B1FF',
          error: '#d32f2f',
          info: '#2196f3',
          success: '#43a047',
          warning: '#ffa000',
          background: '#f5f6fa',
        },
      },
    },
  },
})

export default vuetify
