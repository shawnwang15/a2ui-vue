import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { COPY, type DocsCopy, type DocsLocale } from '../i18n/messages'

export function useDocsLocale() {
  const { lang, page } = useData()
  const locale = computed<DocsLocale>(() => (lang.value === 'en-US' ? 'en' : 'zh'))
  const copy = computed<DocsCopy>(() => COPY[locale.value])
  const prefix = computed(() => (locale.value === 'en' ? '/en' : ''))

  function href(path: string): string {
    const normalized = path.startsWith('/') ? path : `/${path}`
    const link = normalized.replace(/^(\/v1\/guide\/[\w-]+)(?=[?#]|$)/, '$1.html')
    return withBase(`${prefix.value}${link}`)
  }

  function switchLocale(): string {
    const next: DocsLocale = locale.value === 'zh' ? 'en' : 'zh'
    const relative = page.value.relativePath
      .replace(/^en\//, '')
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '.html')
    return withBase(`${next === 'en' ? '/en' : ''}/${relative}`) + location.search + location.hash
  }

  return { locale, copy, prefix, href, switchLocale, page }
}
