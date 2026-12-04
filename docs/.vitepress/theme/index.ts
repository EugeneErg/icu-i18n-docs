import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import MachineNotice from './MachineNotice.vue'

// the default theme, with a notice on the pages a provider translated and no person checked yet
export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'doc-before': () => h(MachineNotice),
    'home-hero-before': () => h(MachineNotice),
  }),
}
