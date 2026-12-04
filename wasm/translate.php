<?php

declare(strict_types=1);

/**
 * Translates a page of the site in the visitor's browser: this script runs in PHP compiled to WebAssembly, with the
 * translator, the Markdown formatter and the free Google endpoint, as bin/translate.php does at build. The only
 * thing the browser lends it is the network: an HTTP request goes to JavaScript's fetch() (JsHttpClient).
 *
 * Input, as environment variables: ICU_PAGE, the English Markdown of the page; ICU_NAME, its path; ICU_LOCALE, the
 * language; ICU_MEMORY, the SQLite file of the memory of translations, kept by the browser between visits.
 * Output: the page in the language.
 */

use Doctrine\DBAL\DriverManager;
use EugeneErg\DbalIcuI18nTranslator\DbalStorage;
use EugeneErg\GoogleInformalIcuI18nTranslator\Client\Client;
use EugeneErg\GoogleInformalIcuI18nTranslator\Client\PsrClient;
use EugeneErg\GoogleInformalIcuI18nTranslator\GoogleInformalTranslator;
use EugeneErg\ICUMessageFormatParser\Parser;
use EugeneErg\MarkdownFormatterIcuI18nTranslator\MarkdownFormatter;
use Nyholm\Psr7\Factory\Psr17Factory;
use Psr\Http\Client\ClientInterface;
use Psr\Http\Message\RequestInterface;
use Psr\Http\Message\ResponseInterface;
use Psr\SimpleCache\CacheInterface;

require __DIR__ . '/vendor/autoload.php';

/**
 * PSR-18 over JavaScript's fetch(): the request goes to the page by post_message_to_js(), the response comes back.
 */
final readonly class JsHttpClient implements ClientInterface
{
    public function __construct(private Psr17Factory $factory = new Psr17Factory())
    {
    }

    public function sendRequest(RequestInterface $request): ResponseInterface
    {
        $headers = [];

        foreach ($request->getHeaders() as $name => $values) {
            $headers[$name] = implode(', ', $values);
        }

        /** @var array{status: int, body: string} $answer */
        $answer = json_decode((string) post_message_to_js(json_encode([
            'method' => $request->getMethod(),
            'url' => (string) $request->getUri(),
            'headers' => $headers,
            'body' => (string) $request->getBody(),
        ], JSON_THROW_ON_ERROR)), true, flags: JSON_THROW_ON_ERROR);

        if ($answer['status'] === 0) {
            throw new RuntimeException('The browser could not reach ' . $request->getUri()->getHost() . ': ' . $answer['body']);
        }

        return $this->factory->createResponse($answer['status'])->withBody($this->factory->createStream($answer['body']));
    }
}

/**
 * The cache of one run: the languages Google knows.
 */
final class ArrayCache implements CacheInterface
{
    /** @var array<string, mixed> */
    private array $values = [];

    public function get(string $key, mixed $default = null): mixed
    {
        return $this->values[$key] ?? $default;
    }

    public function set(string $key, mixed $value, DateInterval|int|null $ttl = null): bool
    {
        $this->values[$key] = $value;

        return true;
    }

    public function delete(string $key): bool
    {
        unset($this->values[$key]);

        return true;
    }

    public function clear(): bool
    {
        $this->values = [];

        return true;
    }

    public function getMultiple(iterable $keys, mixed $default = null): iterable
    {
        $values = [];

        foreach ($keys as $key) {
            $values[$key] = $this->get($key, $default);
        }

        return $values;
    }

    public function setMultiple(iterable $values, DateInterval|int|null $ttl = null): bool
    {
        foreach ($values as $key => $value) {
            $this->set((string) $key, $value);
        }

        return true;
    }

    public function deleteMultiple(iterable $keys): bool
    {
        foreach ($keys as $key) {
            $this->delete($key);
        }

        return true;
    }

    public function has(string $key): bool
    {
        return isset($this->values[$key]);
    }
}

$page = (string) getenv('ICU_PAGE');
$locale = (string) getenv('ICU_LOCALE');
$memory = (string) getenv('ICU_MEMORY');
$name = (string) getenv('ICU_NAME');

$connection = DriverManager::getConnection(['driver' => 'pdo_sqlite', 'path' => $memory]);
$storage = new DbalStorage($connection);
$storage->schema()->install($connection);
$factory = new Psr17Factory();

$translator = $storage->translator(
    providers: [new GoogleInformalTranslator(new Client(new PsrClient(new JsHttpClient($factory), $factory, $factory), 'https://translate.googleapis.com'), new Parser(), new ArrayCache())],
    formatters: ['markdown' => new MarkdownFormatter(
        frontmatter: ['hero.text', 'hero.tagline', 'hero.actions.*.text', 'features.*.title', 'features.*.details'],
        anchors: true,
        machine: 'machineTranslated',
    )],
);

$translator->addFile('markdown', $name, $page, 'en');
echo $translator->updateFile('markdown', $name, $page, $locale);
