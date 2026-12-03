import { defineConfig } from 'vitepress'
import { groups } from '../../scripts/packages.mjs'
import { productsFooter, productsNav } from '../../scripts/products.mjs'

export default defineConfig({
  title: 'ICU i18n translator',
  description: 'Machine translation of ICU MessageFormat for PHP: plurals, selects, files of every format, translation memory.',
  base: '/icu-i18n-docs/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/overview' },
      { text: 'Packages', link: '/packages/' },
      productsNav('ICU i18n translator'),
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          items: [
            { text: 'Overview', link: '/guide/overview' },
            { text: 'Getting started', link: '/guide/getting-started' },
            { text: 'Choosing a format', link: '/guide/formats' },
            { text: 'Translation providers', link: '/guide/providers' },
            { text: 'Machine translations and review', link: '/guide/review' },
            { text: 'Laravel', link: '/guide/laravel' },
            { text: 'Symfony, CodeIgniter, Yii', link: '/guide/frameworks' },
            { text: 'WordPress', link: '/guide/wordpress' },
          ],
        },
      ],
      '/packages/': groups.map((group) => ({
        text: group.title,
        items: group.packages.map((pkg) => ({ text: pkg.repo.replace(/-icu-i18n-translat(or|e)$/, '') || pkg.repo, link: `/packages/${pkg.slug}` })),
      })),
    },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/EugeneErg/icu-i18n-translator' }],
    editLink: {
      pattern: 'https://github.com/EugeneErg/icu-i18n-docs/edit/main/docs/:path',
    },
    footer: { message: `MIT licensed · Also: ${productsFooter('ICU i18n translator')}` },
  },
})
