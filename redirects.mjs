// Writes site/: a page for every address of the old site that sends the reader to the same page of
// https://eugeneerg.github.io/docs/icu-i18n/, where the documentation lives now.
import { mkdir, writeFile } from 'node:fs/promises';

const target = 'https://eugeneerg.github.io/docs/icu-i18n/';

// old page (without .html) → new page, relative to the target
const pages = {
  '': '',
  'guide/formats': 'formats',
  'guide/frameworks': 'frameworks',
  'guide/getting-started': 'getting-started',
  'guide/laravel': 'laravel',
  'guide/overview': 'overview',
  'guide/providers': 'providers',
  'guide/review': 'review',
  'guide/wordpress': 'wordpress',
  'packages/': 'packages/',
  'packages/index': 'packages/',
  'packages/translator': 'packages/translator',
  'packages/json': 'packages/json',
  'packages/php-array': 'packages/php-array',
  'packages/yaml': 'packages/yaml',
  'packages/po': 'packages/po',
  'packages/mo': 'packages/mo',
  'packages/l10n-php': 'packages/l10n-php',
  'packages/xliff': 'packages/xliff',
  'packages/xcstrings': 'packages/xcstrings',
  'packages/markdown': 'packages/markdown',
  'packages/android': 'packages/android',
  'packages/laravel-syntax': 'packages/laravel-syntax',
  'packages/llm': 'packages/llm',
  'packages/claude': 'packages/claude',
  'packages/deepl': 'packages/deepl',
  'packages/google-cloud': 'packages/google-cloud',
  'packages/azure': 'packages/azure',
  'packages/amazon': 'packages/amazon',
  'packages/libretranslate': 'packages/libretranslate',
  'packages/google-informal': 'packages/google-informal',
  'packages/http-provider': 'packages/http-provider',
  'packages/dbal': 'packages/dbal',
  'packages/sync': 'packages/sync',
  'packages/laravel': 'packages/laravel',
  'packages/laravel-google-informal': 'packages/laravel-google-informal',
  'packages/wordpress': 'packages/wordpress',
  'packages/symfony': 'packages/symfony',
  'packages/codeigniter': 'packages/codeigniter',
  'packages/yii': 'packages/yii',
  'packages/assert': 'packages/assert',
  'packages/icu-message-format-parser': 'packages/icu-message-format-parser',
  'packages/printf-format-parser': 'packages/printf-format-parser',
  'packages/peg-parser': 'packages/peg-parser',
  'packages/string-parser': 'packages/string-parser'
};

function page(to, script) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved to eugeneerg.github.io/docs/icu-i18n</title>
<link rel="canonical" href="${to}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${to}">
<script>${script}</script>
</head>
<body>
<p>The documentation of the ICU i18n translator has moved: <a href="${to}">${to}</a>.</p>
</body>
</html>
`;
}

// the anchor of the old address goes along
const keepHash = (to) => `location.replace(${JSON.stringify(to)} + location.hash);`;

for (const [from, to] of Object.entries(pages)) {
  const file = from === '' || from.endsWith('/') ? `site/${from}index.html` : `site/${from}.html`;
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  await writeFile(file, page(target + to, keepHash(target + to)));
}

// any other address: the same page under the new site when it has one, or its home
const fallback = `var map = ${JSON.stringify(pages)};
var path = location.pathname.replace(/^\\/icu-i18n-docs\\/?/, '').replace(/\\.html$/, '');
location.replace(${JSON.stringify(target)} + (map[path] !== undefined ? map[path] : '') + location.hash);`;
await writeFile('site/404.html', page(target, fallback));

console.log(`${Object.keys(pages).length} pages and 404.html written to site/.`);
