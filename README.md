# ICU i18n docs

The documentation site of the ICU i18n translator and its packages: https://eugeneerg.github.io/icu-i18n-docs/

The "Products" menu and the footer link to the author's other sites (`scripts/products.mjs`); the same file is in every docs repository: collections-docs, icu-i18n-docs and assert-docs.

## Translations

The site is translated with the translator itself — a demonstration of it — into the languages of
`i18n/languages.json`, by the free Google endpoint ([google-informal](https://github.com/EugeneErg/google-informal-icu-i18n-translator)):

- every page has a PO catalog per language, `i18n/{language}/…/{page}.po`: the memory of its translations;
- the page in a language, `docs/{language}/…`, is the English page with its texts translated
  ([markdown-formatter](https://github.com/EugeneErg/markdown-formatter-icu-i18n-translator)), written anew from the
  catalog by `php bin/translate.php` ([sync](https://github.com/EugeneErg/sync-icu-i18n-translator)) and not kept in git;
- the words of the theme — menus, labels, the notice — are `docs/.vitepress/locales/{language}.json`.

A text Google translated is `fuzzy` in its catalog, and its page shows a notice with a link to the English page and
to the catalog. **To correct a translation**, edit its `msgstr` in the catalog (Poedit, or "Edit this page" on the
site) and remove the `fuzzy` mark: the text is then a person's and is never translated again.

The Translate workflow brings the texts new on `main` or in a readme as a pull request every night; Deploy
translates what is newer still for its build. A language is added to `i18n/languages.json` and `.gitignore`
(`docs/{language}/`).

```bash
npm ci && composer install
npm run readmes        # READMES_FROM=<dir> for local clones
php bin/translate.php
npx vitepress dev docs
```
