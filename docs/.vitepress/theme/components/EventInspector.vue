<script setup lang="ts">
import type { A2uiOutboundMessage } from 'a2ui-vue'
import { useDocsLocale } from '../composables/locale'
import JsonView from './JsonView.vue'
defineProps<{ events: readonly A2uiOutboundMessage[] }>()
const { copy } = useDocsLocale()
</script>
<template>
  <p v-if="!events.length" class="docs-empty">{{ copy.emptyEvents }}</p>
  <JsonView v-for="(event, i) in events" :key="events.length - i" :value="event" />
</template>
