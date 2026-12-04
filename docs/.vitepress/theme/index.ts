import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import LiveTranslation from './LiveTranslation.vue'
import MachineNotice from './MachineNotice.vue'
import './style.css'

// the default theme, with a notice on the pages a provider translated and no person checked yet, and any other
// language translated in the visitor's browser; the language menu is LanguageMenu (see the aliases in config.mts)
export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'doc-before': () => [h(MachineNotice), h(LiveTranslation)],
    'home-hero-before': () => [h(MachineNotice), h(LiveTranslation)],
  }),
}
