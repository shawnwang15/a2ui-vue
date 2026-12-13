<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { themeToStyle, type A2uiTheme } from 'a2ui-vue'
import interactive from '../../../packages/vue-renderer/test/fixtures/interactive.json'
import { load, theme } from '../runtime'

type Mode = NonNullable<A2uiTheme['mode']>

const primaryColor = ref(theme.value.primaryColor ?? '#6a6dcd')
const radius = ref(theme.value.tokens?.['--a2ui-border-radius'] ?? '8px')
const mode = ref<Mode>(theme.value.mode ?? 'system')

const customProperties = computed(() =>
  Object.entries(themeToStyle(theme.value))
    .map(([name, value]) => `${name}: ${value}`)
    .join('\n'),
)

function apply(): void {
  theme.value = {
    mode: mode.value,
    primaryColor: primaryColor.value,
    tokens: { '--a2ui-border-radius': radius.value },
  }
}

onMounted(() => load(interactive))
</script>

<template>
  <div class="page">
    <h1 class="page__title">Theme</h1>
    <p class="page__intro">
      A2UI 1.0 has no theme on the wire. The application owns the look: a theme becomes <code>--a2ui-*</code> custom
      properties on every surface, and the components read those.
    </p>
    <label class="field">
      <span>Primary color</span>
      <input v-model="primaryColor" type="color" />
    </label>
    <label class="field">
      <span>Border radius</span>
      <input v-model="radius" type="text" />
    </label>
    <fieldset class="field">
      <legend>Color scheme</legend>
      <label v-for="option in (['system', 'light', 'dark'] as const)" :key="option" class="field__radio">
        <input v-model="mode" type="radio" name="mode" :value="option" />
        {{ option }}
      </label>
    </fieldset>
    <button class="button" @click="apply">Apply</button>
    <h2 class="page__heading">Custom properties</h2>
    <pre class="page__code">{{ customProperties }}</pre>
  </div>
</template>
