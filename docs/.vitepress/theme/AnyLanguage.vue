<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData, useRouter, withBase } from 'vitepress'
import { codes, language, name, remember } from '../live/language'

// The language button: any language Google knows, by its name or code. A language the site is translated into
// opens its pages; any other translates each page in the browser (LiveTranslation).
const { site, page, localeIndex } = useData()
const router = useRouter()
const open = ref(false)
const query = ref('')
const options = computed(() => codes.map((code) => ({ code, label: `${name(code)} (${code})` })))

onMounted(remember)

function choose(): void {
  const wanted = query.value.trim().toLowerCase()
  const found = options.value.find((option) => option.code.toLowerCase() === wanted || option.label.toLowerCase() === wanted || name(option.code).toLowerCase() === wanted)
  const code = found?.code ?? (/^[a-z]{2,3}(-[a-z0-9]+)?$/i.test(wanted) ? wanted : null)

  if (code === null) {
    return
  }

  // the page itself, whatever language it is shown in now
  const path = page.value.relativePath.replace(localeIndex.value === 'root' ? /^$/ : new RegExp(`^${localeIndex.value}/`), '').replace(/(index)?\.md$/, '')
  open.value = false
  query.value = ''

  if (code === 'en') {
    language.value = null
    router.go(withBase('/' + path))
  } else if (code in site.value.locales) {
    language.value = null
    router.go(withBase(`/${code}/${path}`))
  } else {
    language.value = code

    if (localeIndex.value !== 'root') {
      router.go(withBase('/' + path))
    }
  }
}
</script>

<template>
  <div class="any-language">
    <button class="button" type="button" :aria-expanded="open" @click="open = !open">
      {{ language === null ? 'Any language' : name(language) }}
    </button>
    <form v-if="open" class="panel" @submit.prevent="choose">
      <label for="any-language-input">Read this site in any language — it is translated in your browser:</label>
      <input id="any-language-input" v-model="query" list="any-language-list" placeholder="Language or code, e.g. Deutsch or de" autocomplete="off">
      <datalist id="any-language-list">
        <option value="English (en)" />
        <option v-for="option in options" :key="option.code" :value="option.label" />
      </datalist>
      <button type="submit">Translate</button>
    </form>
  </div>
</template>

<style scoped>
.any-language {
  position: relative;
  display: flex;
  align-items: center;
  margin-left: 12px;
}

.button {
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  white-space: nowrap;
}

.button:hover {
  color: var(--vp-c-brand-1);
}

.panel {
  position: absolute;
  top: 40px;
  right: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 300px;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
  font-size: 13px;
  line-height: 1.5;
}

.panel input {
  padding: 6px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
}

.panel button {
  align-self: flex-end;
  padding: 4px 14px;
  border-radius: 6px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 500;
}
</style>
