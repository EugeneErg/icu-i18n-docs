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
      { slug: 'xliff', repo: 'xliff-formatter-icu-i18n-translator', name: 'eugene-erg/xliff-formatter-icu-i18n-translator', summary: 'XLIFF 1.2 and 2.0: notes, states, inline markup.' },
      { slug: 'xcstrings', repo: 'xcstrings-formatter-icu-i18n-translator', name: 'eugene-erg/xcstrings-formatter-icu-i18n-translator', summary: 'Apple String Catalogs: every language in one file.' },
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
      { slug: 'google-informal', repo: 'google-informal-icu-i18n-translator', name: 'eugene-erg/google-informal-icu-i18n-translator', summary: 'The free Google Translate endpoint, for development and drafts.' },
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
    title: 'Parsers',
    packages: [
      { slug: 'icu-message-format-parser', repo: 'icu-message-format-parser', name: 'eugene-erg/icu-message-format-parser', summary: 'ICU MessageFormat parser and assembler.' },
      { slug: 'printf-format-parser', repo: 'printf-format-parser', name: 'eugene-erg/printf-format-parser', summary: 'printf formats of C, Java (Android) and Objective-C, and their ICU equivalents.' },
      { slug: 'string-parser', repo: 'string-parser', name: 'eugene-erg/string-parser', summary: 'Splits a string into a tree of regions by a small grammar.' },
    ],
  },
];

export const packages = groups.flatMap((group) => group.packages);
