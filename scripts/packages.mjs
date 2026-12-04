// Every package of the ecosystem: the site takes its page from the readme of its repository.
export const owner = 'EugeneErg';

export const groups = [
  {
    title: 'Core',
    packages: [
      { slug: 'translator', repo: 'icu-i18n-translator', name: 'eugene-erg/icu-i18n-translator', summary: 'The translator: ICU messages, translation memory, files, providers.' },
    ],
  },
  {
    title: 'File formats',
    packages: [
      { slug: 'json', repo: 'json-formatter-icu-i18n-translator', name: 'eugene-erg/json-formatter-icu-i18n-translator', summary: 'JSON: FormatJS, i18next, vue-i18n, Laravel lang/*.json.' },
      { slug: 'php-array', repo: 'php-array-formatter-icu-i18n-translator', name: 'eugene-erg/php-array-formatter-icu-i18n-translator', summary: 'PHP arrays, as Laravel keeps lang/en/*.php; never executed.' },
      { slug: 'yaml', repo: 'yaml-formatter-icu-i18n-translator', name: 'eugene-erg/yaml-formatter-icu-i18n-translator', summary: 'YAML, as Symfony keeps translations/*.yaml.' },
      { slug: 'po', repo: 'po-formatter-icu-i18n-translator', name: 'eugene-erg/po-formatter-icu-i18n-translator', summary: 'gettext PO: Plural-Forms, msgctxt, extracted comments, fuzzy.' },
      { slug: 'mo', repo: 'mo-formatter-icu-i18n-translator', name: 'eugene-erg/mo-formatter-icu-i18n-translator', summary: 'gettext MO, the compiled catalogs gettext, PHP and WordPress load.' },
      { slug: 'l10n-php', repo: 'l10n-php-formatter-icu-i18n-translator', name: 'eugene-erg/l10n-php-formatter-icu-i18n-translator', summary: 'WordPress .l10n.php files, read without running them.' },
      { slug: 'xliff', repo: 'xliff-formatter-icu-i18n-translator', name: 'eugene-erg/xliff-formatter-icu-i18n-translator', summary: 'XLIFF 1.2 and 2.0: notes, states, inline markup.' },
      { slug: 'xcstrings', repo: 'xcstrings-formatter-icu-i18n-translator', name: 'eugene-erg/xcstrings-formatter-icu-i18n-translator', summary: 'Apple String Catalogs: every language in one file.' },
      { slug: 'markdown', repo: 'markdown-formatter-icu-i18n-translator', name: 'eugene-erg/markdown-formatter-icu-i18n-translator', summary: 'Markdown documents translated text by text over their source, as po4a does; this site in other languages.' },
      { slug: 'android', repo: 'android-resources-formatter-icu-i18n-translator', name: 'eugene-erg/android-resources-formatter-icu-i18n-translator', summary: 'Android strings.xml: native printf resources or ICU strings.' },
    ],
  },
  {
    title: 'Message syntaxes',
    packages: [
      { slug: 'laravel-syntax', repo: 'laravel-syntax-icu-i18n-translator', name: 'eugene-erg/laravel-syntax-icu-i18n-translator', summary: 'Laravel :name placeholders and a|b plurals.' },
    ],
  },
  {
    title: 'Translation providers',
    packages: [
      { slug: 'llm', repo: 'llm-icu-i18n-translator', name: 'eugene-erg/llm-icu-i18n-translator', summary: 'Any language model: OpenAI-compatible servers, local models, command-line tools.' },
      { slug: 'claude', repo: 'claude-icu-i18n-translator', name: 'eugene-erg/claude-icu-i18n-translator', summary: 'Claude through the Anthropic API or Claude Code.' },
      { slug: 'deepl', repo: 'deepl-icu-i18n-translator', name: 'eugene-erg/deepl-icu-i18n-translator', summary: 'DeepL: context, formality, batches.' },
      { slug: 'google-cloud', repo: 'google-cloud-icu-i18n-translator', name: 'eugene-erg/google-cloud-icu-i18n-translator', summary: 'Google Cloud Translation: Basic with a key, Advanced with a service account.' },
      { slug: 'azure', repo: 'azure-icu-i18n-translator', name: 'eugene-erg/azure-icu-i18n-translator', summary: 'Azure AI Translator: regions, custom domains, Custom Translator.' },
      { slug: 'amazon', repo: 'amazon-icu-i18n-translator', name: 'eugene-erg/amazon-icu-i18n-translator', summary: 'Amazon Translate, signed without the AWS SDK.' },
      { slug: 'libretranslate', repo: 'libretranslate-icu-i18n-translator', name: 'eugene-erg/libretranslate-icu-i18n-translator', summary: 'LibreTranslate: open source, on your own server.' },
      { slug: 'google-informal', repo: 'google-informal-icu-i18n-translator', name: 'eugene-erg/google-informal-icu-i18n-translator', summary: 'The free Google Translate endpoint, for development and drafts.' },
      { slug: 'http-provider', repo: 'http-provider-icu-i18n-translator', name: 'eugene-erg/http-provider-icu-i18n-translator', summary: 'What the HTTP providers share, for a provider of yours: retries, errors, markup, batches.' },
    ],
  },
  {
    title: 'Storage and sync',
    packages: [
      { slug: 'dbal', repo: 'dbal-icu-i18n-translator', name: 'eugene-erg/dbal-icu-i18n-translator', summary: 'The translation memory on Doctrine DBAL: MySQL, MariaDB, PostgreSQL, SQLite.' },
      { slug: 'sync', repo: 'sync-icu-i18n-translator', name: 'eugene-erg/sync-icu-i18n-translator', summary: 'Keeps a folder of translation files in step with its source language.' },
    ],
  },
  {
    title: 'Laravel',
    packages: [
      { slug: 'laravel', repo: 'laravel-icu-i18n-translate', name: 'eugene-erg/laravel-icu-i18n-translate', summary: 'Eloquent storage, the container binding and php artisan i18n:sync.' },
      { slug: 'laravel-google-informal', repo: 'laravel-google-informal-icu-i18n-translate', name: 'eugene-erg/laravel-google-informal-icu-i18n-translate', summary: 'The Google provider registered in Laravel.' },
    ],
  },
  {
    title: 'WordPress',
    packages: [
      { slug: 'wordpress', repo: 'wordpress-icu-i18n-translator', name: 'eugene-erg/wordpress-icu-i18n-translator', summary: 'A plugin: wp icu-i18n sync translates a .pot into .po, .mo and .l10n.php; a zip for sites without Composer.' },
    ],
  },
  {
    title: 'Other frameworks',
    packages: [
      { slug: 'symfony', repo: 'symfony-icu-i18n-translator', name: 'eugene-erg/symfony-icu-i18n-translator', summary: 'A Symfony bundle: the translator as a service, providers by tags, bin/console icu-i18n:sync.' },
      { slug: 'codeigniter', repo: 'codeigniter-icu-i18n-translator', name: 'eugene-erg/codeigniter-icu-i18n-translator', summary: 'CodeIgniter 4: services, spark icu-i18n:sync for app/Language.' },
      { slug: 'yii', repo: 'yii-icu-i18n-translator', name: 'eugene-erg/yii-icu-i18n-translator', summary: 'Yii 3: params and di for yiisoft/config, ./yii icu-i18n:sync for messages/.' },
    ],
  },
  {
    title: 'Integrations',
    packages: [
      { slug: 'assert', repo: 'assert-icu-i18n-translator', name: 'eugene-erg/assert-icu-i18n-translator', summary: 'Validation messages of eugene-erg/assert in any language.' },
    ],
  },
  {
    title: 'Parsers',
    packages: [
      { slug: 'icu-message-format-parser', repo: 'icu-message-format-parser', name: 'eugene-erg/icu-message-format-parser', summary: 'ICU MessageFormat parser (on peg-parser) and assembler.' },
      { slug: 'printf-format-parser', repo: 'printf-format-parser', name: 'eugene-erg/printf-format-parser', summary: 'printf formats of C, Java (Android) and Objective-C, and their ICU equivalents.' },
      { slug: 'peg-parser', repo: 'peg-parser', name: 'eugene-erg/peg-parser', summary: 'Parsing expression grammars: a string into a tree of nodes and tokens, with the place and reason of an error.' },
      { slug: 'string-parser', repo: 'string-parser', name: 'eugene-erg/string-parser', summary: 'Superseded by peg-parser. Splits a string into a tree of regions by start and end patterns.' },
    ],
  },
];

export const packages = groups.flatMap((group) => group.packages);
