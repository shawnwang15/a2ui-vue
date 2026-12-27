<script setup lang="ts">
import { useDocsLocale } from '../composables/locale'
import JsonView from './JsonView.vue'
defineProps<{ data: Readonly<Record<string, unknown>> }>()
const { copy } = useDocsLocale()
</script>
<template>
  <JsonView v-if="Object.keys(data).length" :value="data" />
  <p v-else class="docs-empty">{{ copy.emptyData }}</p>
</template>
