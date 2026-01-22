// plugins/vuetify.js
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css' // Ensure you are using css-loader

const customTheme = {
  dark: false,
  colors: {
    background: '#F5FAFD', // Matches your Flutter AppColors.background
    surface: '#FFFFFF',
    primary: '#1F5EFF', // Matches your Flutter AppColors.primaryBlue
    secondary: '#9CA3AF', // Matches your Flutter AppColors.textSecondary
    error: '#EF4444',
    info: '#3B82F6',
    success: '#10B981',
    warning: '#F59E0B',
  },
}

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'customTheme',
    themes: {
      customTheme,
    },
  },
  icons: {
    defaultSet: 'mdi',
  },
})

export default vuetify
