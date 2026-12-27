<script setup lang="ts">
import { useData } from 'vitepress'
import { useLocalStorage } from '@vueuse/core'
import { useDocsLocale } from '../composables/locale'

type Appearance = 'light' | 'dark' | 'auto'

const { copy } = useDocsLocale()
const { isDark } = useData()
const appearance = useLocalStorage<Appearance>('vitepress-theme-appearance', 'auto')
</script>

<template>
  <label class="docs-appearance" :title="copy.appearance">
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path v-if="isDark" d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z" />
      <g v-else>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
      </g>
    </svg>
    <span class="docs-sr">{{ copy.appearance }}</span>
    <select v-model="appearance" :aria-label="copy.appearance">
      <option value="light">{{ copy.appearanceLight }}</option>
      <option value="dark">{{ copy.appearanceDark }}</option>
      <option value="auto">{{ copy.appearanceSystem }}</option>
    </select>
  </label>
</template>
