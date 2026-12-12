// The site moved to https://eugeneerg.github.io/docs/icu-i18n/ — one site for every library of EugeneErg, with these
// pages, their translations and the translation in the browser. This writes the old site as redirects: every page
// it had leads to the same page there, in the same language; any other address (404.html) to the section.
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { groups } from './packages.mjs';

const target = 'https://eugeneerg.github.io/docs';
const out = new URL('../dist/', import.meta.url);
const languages = ['', ...JSON.parse(readFileSync(new URL('../i18n/languages.json', import.meta.url), 'utf8')).map((code) => `${code}/`)];
const guide = ['overview', 'getting-started', 'formats', 'providers', 'review', 'laravel', 'frameworks', 'wordpress'];
const packages = groups.flatMap((group) => group.packages.map((pkg) => pkg.slug));

const page = (url) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved to EugeneErg docs</title>
<link rel="canonical" href="${url}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${url}">
<script>location.replace(${JSON.stringify(url)} + location.hash)</script>
</head>
<body>
<p>The documentation of the ICU i18n translator moved: <a href="${url}">${url}</a></p>
</body>
</html>
`;

// the old path (under /icu-i18n-docs/, no extension) and the new one
const pages = languages.flatMap((language) => [
  ['', `${language}icu-i18n/`],
  ['guide/', `${language}icu-i18n/overview`],
  ...guide.map((name) => [`guide/${name}`, `${language}icu-i18n/${name}`]),
  ['packages/', `${language}icu-i18n/packages/`],
  ...packages.map((slug) => [`packages/${slug}`, `${language}icu-i18n/packages/${slug}`]),
].map(([from, to]) => [language + from, to]));

await rm(out, { recursive: true, force: true });

for (const [from, to] of pages) {
  // GitHub Pages serves /a/b from a/b.html and /a/b/ from a/b/index.html
  const file = from === '' || from.endsWith('/') ? `${from}index.html` : `${from}.html`;
  await mkdir(new URL(file.split('/').slice(0, -1).map((part) => part + '/').join(''), out), { recursive: true });
  await writeFile(new URL(file, out), page(`${target}/${to}`));
}

await writeFile(new URL('404.html', out), page(`${target}/icu-i18n/`));
console.log(`${pages.length} redirects written to dist/.`);
