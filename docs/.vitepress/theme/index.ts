import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import AnyLanguage from './AnyLanguage.vue'
import LiveTranslation from './LiveTranslation.vue'
import MachineNotice from './MachineNotice.vue'

// the default theme, with a notice on the pages a provider translated and no person checked yet, and any other
// language translated in the visitor's browser
export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'nav-bar-content-after': () => h(AnyLanguage),
    'doc-before': () => [h(MachineNotice), h(LiveTranslation)],
    'home-hero-before': () => [h(MachineNotice), h(LiveTranslation)],
  }),
}
