# ICU i18n docs

The documentation site of the ICU i18n translator and its packages: https://eugeneerg.github.io/icu-i18n-docs/

The "Products" menu and the footer link to the author's other sites (`scripts/products.mjs`); the same file is in every docs repository: collections-docs, icu-i18n-docs and assert-docs.

## Translations

The site is translated with the translator itself — a demonstration of it — into the languages of
`i18n/languages.json`, by [Azure AI Translator](https://github.com/EugeneErg/azure-icu-i18n-translator) when
`AZURE_TRANSLATOR_KEY` is set, and by the free Google endpoint
([google-informal](https://github.com/EugeneErg/google-informal-icu-i18n-translator)) otherwise:

- every page has a PO catalog per language, `i18n/{language}/…/{page}.po`: the memory of its translations;
- the page in a language, `docs/{language}/…`, is the English page with its texts translated
  ([markdown-formatter](https://github.com/EugeneErg/markdown-formatter-icu-i18n-translator)), written anew from the
  catalog by `php bin/translate.php` ([sync](https://github.com/EugeneErg/sync-icu-i18n-translator)) and not kept in git;
- the words of the theme — menus, labels, the notice — are `docs/.vitepress/locales/{language}.json`.

A text a provider translated is `fuzzy` in its catalog, and its page shows a notice with a link to the English page and
to the catalog. **To correct a translation**, edit its `msgstr` in the catalog (Poedit, or "Edit this page" on the
site) and remove the `fuzzy` mark: the text is then a person's and is never translated again.

The catalogs in git are the translations, made once: the build translates nothing (Deploy runs
`php bin/translate.php --offline`), and a text the catalogs do not have stays in English on the site until a run
with a provider translates it. The free Google endpoint refuses GitHub's runners whatever the headers (it answers
"Too Many Requests" to the first request: it goes by the address), so runs on GitHub use Azure.

### Adding a language

Anyone can ask for a language with the issue form **Add a language** — the notice of a page translated in the
browser links to it, filled in. The workflow `language.yml` (or Actions → Add a language → Run workflow) runs
`php bin/translate.php --language=<code>` with Azure: the catalogs of every page in the language, added to
`i18n/languages.json` and `.gitignore`, in a pull request that closes the issue.

**A language is translated once**, however many ask for it: a run claims it by creating the branch
`language/<code>`, which only one push can do. A request for a language the site has, or one claimed by an open pull
request or a running workflow, is answered with a link to it and closed; nothing is translated. A failed run deletes
its branch, so the language can be asked for again (close and reopen the issue).

Setup, once: an Azure **Translator** resource on the free tier F0 (2 million characters a month; it stops there and
charges nothing), its key in the secret `AZURE_TRANSLATOR_KEY` and, for a regional resource, its region in
`AZURE_TRANSLATOR_REGION`; and "Allow GitHub Actions to create and approve pull requests" in Settings → Actions →
General. A pull request opened by a workflow does not start the other workflows: its build runs once it is merged.

On your machine, `php bin/translate.php --language=de` does the same with whichever provider answers.

### Any other language, in the browser

One language menu (`LanguageMenu.vue`, `LanguageScreen.vue` on small screens — in place of the theme's own, by the
aliases in `config.mts`) lists the languages the site is translated into, those translated in this browser before,
and takes any other language Google knows, by its name or code. A language of `i18n/languages.json` opens its pages;
any other is translated page by page **in the visitor's browser, by the same
translator**: PHP 8.3 compiled to WebAssembly ([php-wasm](https://github.com/WordPress/wordpress-playground), with
`intl`) runs `wasm/translate.php` — core, Markdown formatter and the free Google endpoint, packed with its
`vendor/` into `translator.phar` (`wasm/build.php`) — over the English page (`docs/public/sources/`, copied by
`npm run sources`). The browser lends it only the network: PHP's HTTP requests go to `fetch()`.

- The first page loads the runtime, about 20 MB (PHP, `intl`, ICU data); the browser caches it.
- The memory of translations (SQLite) is kept in IndexedDB, and a translated page in `localStorage`: the next visit
  shows it at once, and a text met before is not asked again.
- Only PHP 8.3 is built in: the other versions of `@php-wasm/web` are left out (`docs/.vitepress/live/stub.ts`).
- The page content is translated; the menus, the sidebar and the outline stay in English.

```bash
npm ci && composer install && composer install --working-dir=wasm --no-dev
npm run readmes        # READMES_FROM=<dir> for local clones
npm run sources
php bin/translate.php
php -d phar.readonly=0 wasm/build.php
npx vitepress dev docs
```
