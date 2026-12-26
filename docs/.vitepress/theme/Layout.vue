<script setup lang="ts">
import DefaultTheme from 'vitepress/theme-without-fonts'
import { useRouter } from 'vitepress'
import AppearanceSwitch from './components/AppearanceSwitch.vue'
import { useDocsLocale } from './composables/locale'

const { Layout } = DefaultTheme

const { copy, switchLocale, page } = useDocsLocale()
const router = useRouter()
</script>

<template>
  <Layout>
    <template #nav-bar-content-after>
      <button class="docs-lang" type="button" @click="router.go(switchLocale())">{{ copy.langSwitch }}</button>
      <AppearanceSwitch />
    </template>
    <template #doc-before>
      <div class="chapter" v-if="page.frontmatter.chapter">
        {{ copy.locale === 'zh' ? '指南' : 'Guide' }}
        <span>/</span>
        {{ page.frontmatter.chapter }}
      </div>
    </template>
  </Layout>
</template>
