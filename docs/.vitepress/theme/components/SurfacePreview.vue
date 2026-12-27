<script setup lang="ts">
import { A2uiSurface, type A2uiClient, type A2uiTheme, type SurfaceModel } from 'a2ui-vue'
import { useDocsLocale } from '../composables/locale'

defineProps<{
  client?: A2uiClient
  surfaces: readonly SurfaceModel[]
  theme?: A2uiTheme
}>()

const { copy } = useDocsLocale()
</script>

<template>
  <div class="docs-preview">
    <p v-if="!client || surfaces.length === 0" class="docs-empty">{{ copy.emptyPreview }}</p>
    <A2uiSurface
      v-for="surface in surfaces"
      :key="surface.id"
      :client="client"
      :surface-id="surface.id"
      :theme="theme"
    >
      <template #loading>
        <p class="docs-empty">{{ copy.loading }}</p>
      </template>
      <template #empty>
        <p class="docs-empty">{{ copy.emptyPreview }}</p>
      </template>
      <template #error>
        <p class="docs-error" role="alert">{{ copy.protocolError }}</p>
      </template>
    </A2uiSurface>
  </div>
</template>
