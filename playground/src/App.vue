<script setup lang="ts">
import { computed, ref } from 'vue'
import { A2uiSurface } from 'a2ui-vue'
import CatalogsPage from './pages/CatalogsPage.vue'
import GalleryPage from './pages/GalleryPage.vue'
import JsonPage from './pages/JsonPage.vue'
import RpcPage from './pages/RpcPage.vue'
import ThemePage from './pages/ThemePage.vue'
import { clearSurfaces, errors, outbound, summarizeOutbound, surfaces } from './runtime'

const pages = {
  gallery: { label: 'Gallery', component: GalleryPage },
  json: { label: 'JSON', component: JsonPage },
  theme: { label: 'Theme', component: ThemePage },
  catalogs: { label: 'Catalogs', component: CatalogsPage },
  rpc: { label: 'RPC', component: RpcPage },
} as const

type PageKey = keyof typeof pages

const page = ref<PageKey>('gallery')
const current = computed(() => pages[page.value].component)
</script>

<template>
  <div class="shell">
    <header class="topbar">
      <strong class="topbar__brand">a2ui-vue playground</strong>
      <nav class="tabs" aria-label="Pages">
        <button
          v-for="(entry, key) in pages"
          :key="key"
          class="tabs__tab"
          :class="{ 'tabs__tab--active': page === key }"
          @click="page = key"
        >
          {{ entry.label }}
        </button>
      </nav>
      <button class="topbar__clear" @click="clearSurfaces">Clear surfaces</button>
    </header>

    <div class="body">
      <section class="controls"><component :is="current" /></section>
      <section class="preview" aria-label="Rendered surfaces">
        <p v-if="surfaces.length === 0" class="placeholder">No surface. Load an example from the left.</p>
        <A2uiSurface v-for="surface in surfaces" :key="surface.id" :surface-id="surface.id" />
        <ul v-if="errors.length" class="problems" role="alert">
          <li v-for="(error, index) in errors" :key="index">{{ error.error.code }}: {{ error.error.message }}</li>
        </ul>
      </section>
      <aside class="panel">
        <h2 class="panel__heading">Renderer → agent</h2>
        <p v-if="outbound.length === 0" class="placeholder">Nothing sent yet.</p>
        <ol class="log">
          <li v-for="(message, index) in outbound" :key="index">{{ summarizeOutbound(message) }}</li>
        </ol>
      </aside>
    </div>
  </div>
</template>
