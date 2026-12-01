import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import PawCat from './components/PawCat.vue'
import './styles/index.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-title-before': () => h(PawCat, { class: 'logo', inert: true }),
    }),
}
