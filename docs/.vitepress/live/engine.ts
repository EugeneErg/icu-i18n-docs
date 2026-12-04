import { withBase } from 'vitepress'

// The translator of the site, in PHP compiled to WebAssembly: the same packages bin/translate.php uses at build
// (core, Markdown formatter, free Google endpoint), packed with wasm/translate.php into translator.phar. The
// browser lends it the network — fetch() — and keeps its memory of translations (SQLite) between visits.

export type Progress = (step: 'runtime' | 'translating') => void

export interface Engine {
  translate(markdown: string, locale: string, name: string): Promise<string>
}

let engine: Promise<Engine> | null = null

const store = 'icu-i18n-docs'

// the SQLite memory of translations, kept in IndexedDB
function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(store, 1)
    request.onupgradeneeded = () => request.result.createObjectStore('files')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function keep(name: string, bytes: Uint8Array | null = null): Promise<Uint8Array | null> {
  try {
    const db = await database()

    return await new Promise((resolve, reject) => {
      const files = db.transaction('files', bytes === null ? 'readonly' : 'readwrite').objectStore('files')
      const request = bytes === null ? files.get(name) : files.put(bytes, name)
      request.onsuccess = () => resolve(bytes ?? (request.result instanceof Uint8Array ? request.result : null))
      request.onerror = () => reject(request.error)
    })
  } catch {
    return null
  }
}

export function load(progress: Progress): Promise<Engine> {
  engine ??= (async () => {
    progress('runtime')
    const [{ loadWebRuntime }, { PHP }] = await Promise.all([import('@php-wasm/web'), import('@php-wasm/universal')])
    const [runtime, phar, memory] = await Promise.all([
      loadWebRuntime('8.3', { extensions: ['intl'] }),
      fetch(withBase('/wasm/translator.phar')).then((response) => response.arrayBuffer()),
      keep('memory.sqlite'),
    ])
    const php = new PHP(runtime)
    php.writeFile('/translator.phar', new Uint8Array(phar))

    if (memory !== null) {
      php.writeFile('/memory.sqlite', memory)
    }

    // an HTTP request of PHP, made by the browser: with the headers a page may send to another site without
    // asking it first (CORS), and a failure given back as the status 0
    php.onMessage(async (data: string) => {
      const request = JSON.parse(data) as { method: string, url: string, headers: Record<string, string>, body: string }
      const headers = Object.fromEntries(Object.entries(request.headers).filter(([name]) => ['accept', 'accept-language', 'content-type'].includes(name.toLowerCase())))

      try {
        const response = await fetch(request.url, {
          method: request.method,
          headers,
          body: request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body,
        })

        return JSON.stringify({ status: response.status, body: await response.text() })
      } catch (error) {
        return JSON.stringify({ status: 0, body: error instanceof Error ? error.message : String(error) })
      }
    })

    let queue: Promise<unknown> = Promise.resolve()

    return {
      translate(markdown: string, locale: string, name: string): Promise<string> {
        const run = queue.then(async () => {
          const result = await php.run({
            code: "<?php require 'phar:///translator.phar/translate.php';",
            env: { ICU_PAGE: markdown, ICU_LOCALE: locale, ICU_MEMORY: '/memory.sqlite', ICU_NAME: name },
          })

          if (result.errors !== '' || result.exitCode !== 0) {
            // the message of PHP's error, without its trace
            const message = (result.errors || result.text).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

            throw new Error(message.replace(/^.*?Uncaught /, '').replace(/ in phar:.*$/, '').slice(0, 300))
          }

          await keep('memory.sqlite', php.readFileAsBuffer('/memory.sqlite'))

          return result.text
        })
        queue = run.catch(() => undefined)

        return run
      },
    }
  })()
  engine.catch(() => {
    engine = null
  })

  return engine
}
