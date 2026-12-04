<?php

declare(strict_types=1);

/**
 * Translates the site into the languages of i18n/languages.json with the translator itself — the free Google
 * endpoint as the provider — as a demonstration of it:
 *
 * - every page (docs/index.md, docs/guide/*.md, docs/packages/*.md made by `npm run readmes`) has a PO catalog
 *   per language, i18n/{locale}/…/{page}.po: the memory of its translations, and where a person corrects them;
 * - the page in a language, docs/{locale}/…, is the English page with its texts translated, written anew from
 *   the catalog every time (not kept in git);
 * - the words of the theme (menus, the notice of a machine translation) are docs/.vitepress/locales/{locale}.json.
 *
 * A text Google translated is fuzzy in the catalog, and its page says it is a machine translation; removing the
 * mark in Poedit, or on GitHub, makes the text a person's: it is never translated again.
 *
 * `--offline` translates nothing: a text the catalogs do not have stays in English. The build of the site uses
 * it, as the free endpoint refuses GitHub's runners; the catalogs are kept up to date by running this script
 * without it where Google answers, and committing them.
 */

use Doctrine\DBAL\DriverManager;
use EugeneErg\DbalIcuI18nTranslator\DbalStorage;
use EugeneErg\GoogleInformalIcuI18nTranslator\Client\Client;
use EugeneErg\GoogleInformalIcuI18nTranslator\Client\PsrClient;
use EugeneErg\GoogleInformalIcuI18nTranslator\GoogleInformalTranslator;
use EugeneErg\ICUMessageFormatParser\Parser;
use EugeneErg\IcuI18nTranslator\TranslatorInterface;
use EugeneErg\IcuI18nTranslator\ValueObjects\Translated;
use EugeneErg\JsonFormatterIcuI18nTranslator\JsonFormatter;
use EugeneErg\MarkdownFormatterIcuI18nTranslator\MarkdownFormatter;
use EugeneErg\PoFormatterIcuI18nTranslator\PoFormatter;
use EugeneErg\SyncIcuI18nTranslator\CatalogSync;
use EugeneErg\SyncIcuI18nTranslator\DerivedFile;
use EugeneErg\SyncIcuI18nTranslator\FilePattern;
use EugeneErg\SyncIcuI18nTranslator\SyncAction;
use Symfony\Component\Cache\Adapter\ArrayAdapter;
use Symfony\Component\Cache\Psr16Cache;
use Symfony\Component\HttpClient\Psr18Client;

require __DIR__ . '/../vendor/autoload.php';

$root = dirname(__DIR__);
/** @var list<string> $languages */
$languages = json_decode((string) file_get_contents($root . '/i18n/languages.json'), true, flags: JSON_THROW_ON_ERROR);

// the memory of one run: the catalogs are the memory that stays
$connection = DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]);
$storage = new DbalStorage($connection);
$storage->schema()->install($connection);

$offline = in_array('--offline', $argv, true);
$http = new Psr18Client();
$google = new GoogleInformalTranslator(
    client: new Client(new PsrClient($http, $http, $http), 'https://translate.googleapis.com'),
    parser: new Parser(),
    cache: new Psr16Cache(new ArrayAdapter()),
);

$markdown = new MarkdownFormatter(
    frontmatter: ['hero.text', 'hero.tagline', 'hero.actions.*.text', 'features.*.title', 'features.*.details'],
    links: ['hero.actions.*.link'],
    anchors: true,
    // a link to a page of the site leads to the page in the language
    link: static fn (string $url, string $locale): string => str_starts_with($url, '/') && !str_starts_with($url, '//') ? '/' . $locale . $url : $url,
    machine: 'machineTranslated',
);

// offline, a text without translation is given back as it is: its page shows it in English, and as the catalogs
// of this run are not kept, it is translated by the next run with Google
$asIs = new class implements TranslatorInterface {
    public function translate(array $pattern, string $fromLocale, string $toLocale, string|null $context = null): array
    {
        return $pattern;
    }

    public function translateWithDetect(array $pattern, string $toLocale, string|null $context = null): Translated
    {
        return new Translated('en', $pattern);
    }

    public function canTranslate(string $toLocale, string|null $fromLocale = null): bool
    {
        return true;
    }
};

$translator = $storage->translator(
    providers: [$offline ? $asIs : $google],
    formatters: ['markdown' => $markdown, 'po' => new PoFormatter(), 'json' => new JsonFormatter()],
);

// a page: its catalog in every language, and the page in the language written over it
$pages = static fn (string $source, string $name): FilePattern => new FilePattern(
    'i18n/{locale}/' . $name . '.po',
    'po',
    $name,
    $source,
    [new DerivedFile('docs/{locale}/' . $name . '.md', 'markdown', overSource: true)],
    sourceFormat: 'markdown',
);

$sync = new CatalogSync($translator, $root . '/', [
    $pages('docs/index.md', 'index'),
    $pages('docs/guide/{page}.md', 'guide/{page}'),
    $pages('docs/packages/{page}.md', 'packages/{page}'),
    new FilePattern('docs/.vitepress/locales/{locale}.json', 'json', 'theme'),
]);

foreach ($sync->sync('en', $languages) as $file) {
    if ($file->action !== SyncAction::Unchanged) {
        printf("%-8s %s\n", strtolower($file->action->name), substr($file->path, strlen($root) + 1));
    }
}
