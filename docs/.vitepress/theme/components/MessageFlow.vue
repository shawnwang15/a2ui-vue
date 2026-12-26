<script setup lang="ts">
import { computed, ref } from 'vue'
import { useDocsLocale } from '../composables/locale'
import { seatingMessage } from '../examples/seating'
import JsonView from './JsonView.vue'

const { copy, locale } = useDocsLocale()
const selected = ref(0)
const steps = computed(() => {
  const c = copy.value
  const { surfaceId, catalogId, components } = seatingMessage(locale.value).createSurface
  return [
    {
      title: c.stepCreate,
      hint: c.stepCreateHint,
      code: { version: '1.0', createSurface: { surfaceId, catalogId } },
    },
    { title: c.stepRender, hint: c.stepRenderHint, code: '<A2uiSurface :client="client" surface-id="dinner" />' },
    {
      title: c.stepBind,
      hint: c.stepBindHint,
      code: { component: 'ChoicePicker', value: components.find((item) => item.id === 'seat')?.value },
    },
    {
      title: c.stepAction,
      hint: c.stepActionHint,
      code: { action: { surfaceId, name: 'submit_booking', context: { seating: ['patio'] } } },
    },
    {
      title: c.stepUpdate,
      hint: c.stepUpdateHint,
      code: { version: '1.0', updateDataModel: { surfaceId, path: '/time', value: '19:30' } },
    },
  ]
})
</script>

<template>
  <div class="flow">
    <div class="flow-steps">
      <button
        v-for="(item, index) in steps"
        :key="item.title"
        :aria-pressed="index === selected"
        @click="selected = index"
      >
        <span>0{{ index + 1 }}</span>
        {{ item.title }}
        <span class="material-icons">east</span>
      </button>
    </div>
    <div class="flow-content">
      <p>{{ steps[selected].hint }}</p>
      <small>{{ locale === 'zh' ? '关键片段' : 'Excerpt' }}</small>
      <pre v-if="selected === 1" class="snippet">{{ steps[selected].code }}</pre>
      <JsonView v-else :value="steps[selected].code" />
    </div>
  </div>
</template>
