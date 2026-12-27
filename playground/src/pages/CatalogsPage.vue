<script setup lang="ts">
import { onMounted } from 'vue'
import { BASIC_CATALOG_ID } from 'a2ui-vue'
import { EXTRA_CATALOG_ID, load, mode, startRuntime, type CatalogMode } from '../runtime'

const NOTES: Record<CatalogMode, string> = {
  official:
    'The official basic catalog as it ships: 18 custom elements, exactly as in the official Lit, React and Angular renderers.',
  'vue-overrides':
    'The same catalog id, but Button and TextField are drawn by Vue components from playground/src/overrides. The agent sends the same messages as before.',
  'extra-catalog':
    'The basic catalog plus a second catalog that adds StatCard. The agent picks it per component with @catalogId, and it nests inside the official Column.',
}

const payloads: Record<CatalogMode, unknown> = {
  official: {
    version: '1.0',
    createSurface: {
      surfaceId: 'main',
      catalogId: BASIC_CATALOG_ID,
      components: [
        { id: 'root', component: 'Column', children: ['heading', 'name', 'submit'] },
        { id: 'heading', component: 'Text', text: 'Sign up' },
        {
          id: 'name',
          component: 'TextField',
          label: 'Name',
          value: { '@path': '/name' },
          placeholder: 'Ada Lovelace',
          '@checks': [
            {
              condition: { '@call': 'required', args: { value: { '@path': '/name' } } },
              message: 'Name is required.',
            },
          ],
        },
        {
          id: 'submit',
          component: 'Button',
          child: 'submit_label',
          variant: 'primary',
          action: { event: { name: 'submit', context: { name: { '@path': '/name' } } } },
        },
        { id: 'submit_label', component: 'Text', text: 'Submit' },
      ],
      dataModel: { name: '' },
    },
  },
  'vue-overrides': {
    version: '1.0',
    createSurface: {
      surfaceId: 'main',
      catalogId: BASIC_CATALOG_ID,
      components: [
        { id: 'root', component: 'Column', children: ['heading', 'name', 'submit'] },
        { id: 'heading', component: 'Text', text: 'Sign up' },
        {
          id: 'name',
          component: 'TextField',
          label: 'Name',
          value: { '@path': '/name' },
          placeholder: 'Ada Lovelace',
          '@checks': [
            {
              condition: { '@call': 'required', args: { value: { '@path': '/name' } } },
              message: 'Name is required.',
            },
          ],
        },
        {
          id: 'submit',
          component: 'Button',
          child: 'submit_label',
          variant: 'primary',
          action: { event: { name: 'submit', context: { name: { '@path': '/name' } } } },
        },
        { id: 'submit_label', component: 'Text', text: 'Submit' },
      ],
      dataModel: { name: '' },
    },
  },
  'extra-catalog': {
    version: '1.0',
    createSurface: {
      surfaceId: 'main',
      catalogId: BASIC_CATALOG_ID,
      components: [
        { id: 'root', component: 'Column', children: ['heading', 'stat', 'submit'] },
        { id: 'heading', component: 'Text', text: 'This week' },
        { id: 'stat', component: 'StatCard', '@catalogId': EXTRA_CATALOG_ID, title: 'Surfaces rendered', value: '128', trend: 'up' },
        {
          id: 'submit',
          component: 'Button',
          child: 'submit_label',
          action: { event: { name: 'refresh', context: {} } },
        },
        { id: 'submit_label', component: 'Text', text: 'Refresh' },
      ],
    },
  },
}

function switchTo(next: CatalogMode): void {
  startRuntime(next)
  load(payloads[next])
}

onMounted(() => load(payloads[mode.value]))
</script>

<template>
  <div class="page">
    <h1 class="page__title">Catalogs</h1>
    <p class="page__intro">
      A catalog id is the schema an agent writes against, not who renders it. These are the three ways to fill it.
    </p>
    <div class="segmented" role="radiogroup" aria-label="Catalog mode">
      <button
        v-for="option in (['official', 'vue-overrides', 'extra-catalog'] as const)"
        :key="option"
        class="segmented__option"
        :class="{ 'segmented__option--active': mode === option }"
        role="radio"
        :aria-checked="mode === option"
        @click="switchTo(option)"
      >
        {{ option }}
      </button>
    </div>
    <p class="page__intro">{{ NOTES[mode] }}</p>
  </div>
</template>
