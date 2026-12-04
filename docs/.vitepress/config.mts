import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type DefaultTheme, type LocaleSpecificConfig } from 'vitepress'
import { groups } from '../../scripts/packages.mjs'
import { productsFooter, productsNav } from '../../scripts/products.mjs'

// the languages the site is translated into by bin/translate.php, with the translator itself
const languages: string[] = JSON.parse(readFileSync(new URL('../../i18n/languages.json', import.meta.url), 'utf8'))

type Words = {
  description: string
  nav: Record<'guide' | 'packages' | 'products', string>
  guide: Record<string, string>
  groups: Record<string, string>
  footer: Record<'license' | 'also', string>
  machine: Record<'notice' | 'original' | 'correct', string>
  language: Record<'ready' | 'browser' | 'other' | 'placeholder' | 'translate', string>
  labels: Record<string, string>
}

// the words of the theme in a language: its file, or English until the first translation
function words(language: string): Words {
  for (const file of [language, 'en']) {
    try {
      return JSON.parse(readFileSync(new URL(`./locales/${file}.json`, import.meta.url), 'utf8'))
    } catch {
      continue
    }
  }

  throw new Error('docs/.vitepress/locales/en.json is missing')
}

// the theme of a language: its links lead to its pages
function theme(t: Words, prefix: string): DefaultTheme.Config & { machine: Words['machine'], languageMenu: Words['language'] } {
  const guide = (page: string) => ({ text: t.guide[page] ?? page, link: `${prefix}/guide/${page}` })

  return {
    nav: [
      { text: t.nav.guide, link: `${prefix}/guide/overview` },
      { text: t.nav.packages, link: `${prefix}/packages/` },
      { ...productsNav('ICU i18n translator'), text: t.nav.products },
    ],
    sidebar: {
      [`${prefix}/guide/`]: [
        {
          text: t.nav.guide,
          items: ['overview', 'getting-started', 'formats', 'providers', 'review', 'laravel', 'frameworks', 'wordpress'].map(guide),
        },
      ],
      [`${prefix}/packages/`]: groups.map((group) => ({
        text: t.groups[group.title] ?? group.title,
        items: group.packages.map((pkg) => ({ text: pkg.repo.replace(/-icu-i18n-translat(or|e)$/, '') || pkg.repo, link: `${prefix}/packages/${pkg.slug}` })),
      })),
    },
    footer: { message: `${t.footer.license} · ${t.footer.also}: ${productsFooter('ICU i18n translator')}` },
    // a page in a language is made from its catalog: that is what a person edits
    editLink: {
      text: t.labels.editLink,
      pattern: prefix === ''
        ? 'https://github.com/EugeneErg/icu-i18n-docs/edit/main/docs/:path'
        : ({ filePath }) => `https://github.com/EugeneErg/icu-i18n-docs/edit/main/i18n/${filePath.replace(/\.md$/, '.po')}`,
    },
    machine: t.machine,
    languageMenu: t.language,
    outline: { label: t.labels.outline },
    docFooter: { prev: t.labels.previous, next: t.labels.next },
    lastUpdated: { text: t.labels.lastUpdated },
    returnToTopLabel: t.labels.returnToTop,
    sidebarMenuLabel: t.labels.sidebarMenu,
    darkModeSwitchLabel: t.labels.darkMode,
    langMenuLabel: t.labels.languages,
  }
}

// the words of the search box in a language
function search(t: Words) {
  return {
    button: { buttonText: t.labels.search, buttonAriaLabel: t.labels.search },
    modal: {
      displayDetails: t.labels.search,
      resetButtonTitle: t.labels.reset,
      backButtonTitle: t.labels.close,
      noResultsText: t.labels.noResults,
      footer: { selectText: '↵', navigateText: '↑↓', closeText: 'Esc' },
    },
  }
}

const locales: Record<string, LocaleSpecificConfig<DefaultTheme.Config> & { label: string; lang: string; link?: string }> = {
  root: { label: 'English', lang: 'en', themeConfig: theme(words('en'), '') },
}

for (const language of languages) {
  const t = words(language)
  const name = new Intl.DisplayNames([language], { type: 'language' }).of(language) ?? language

  locales[language] = {
    label: name.charAt(0).toUpperCase() + name.slice(1),
    lang: language,
    link: `/${language}/`,
    description: t.description,
    themeConfig: theme(t, `/${language}`),
  }
}

// the PHP versions of @php-wasm/web the site does not load: without them in the build it ships PHP 8.3 alone
const stub = fileURLToPath(new URL('./live/stub.ts', import.meta.url))
const otherPhp = ['5-2', '7-4', '8-0', '8-1', '8-2', '8-4', '8-5'].map((version) => ({ find: `@php-wasm/web-${version}`, replacement: stub }))
// one language menu, for the translations of the site and any other language, in place of the theme's own
const menus = [
  { find: /^.*\/VPNavBarTranslations\.vue$/, replacement: fileURLToPath(new URL('./theme/LanguageMenu.vue', import.meta.url)) },
  { find: /^.*\/VPNavScreenTranslations\.vue$/, replacement: fileURLToPath(new URL('./theme/LanguageScreen.vue', import.meta.url)) },
]

export default defineConfig({
  title: 'ICU i18n translator',
  vite: {
    resolve: { alias: [...otherPhp, ...menus] },
    // the runtime, its intl extension and ICU data are files the browser fetches when a page is translated
    assetsInclude: ['**/*.wasm', '**/*.so', '**/*.dat'],
    optimizeDeps: { exclude: ['@php-wasm/web', '@php-wasm/universal'] },
  },
  description: words('en').description,
  base: '/icu-i18n-docs/',
  // the English pages copied for the browser to translate are files, not pages
  srcExclude: ['public/**'],
  cleanUrls: true,
  lastUpdated: true,
  locales,
  themeConfig: {
    search: {
      provider: 'local',
      options: { locales: Object.fromEntries(languages.map((language) => [language, { translations: search(words(language)) }])) },
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/EugeneErg/icu-i18n-translator' }],
  },
})
