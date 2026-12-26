<script setup lang="ts">
defineProps<{
  componentId: string
  error?: unknown
}>()

const emit = defineEmits<{
  retry: []
}>()

const baseStyle =
  'display:flex;flex-wrap:wrap;align-items:center;gap:var(--a2ui-spacing-s, 0.5rem);' +
  'padding:var(--a2ui-spacing-s, 0.5rem) var(--a2ui-spacing-m, 1rem);' +
  'border:var(--a2ui-border, 1px solid var(--a2ui-color-border, #ccc));' +
  'border-radius:var(--a2ui-border-radius, 0.25rem);' +
  'color:var(--a2ui-color-on-surface, #333);background:var(--a2ui-color-surface, #fff);' +
  'font-size:var(--a2ui-font-size-s, 0.85rem);'
const buttonStyle =
  'border:var(--a2ui-border, 1px solid var(--a2ui-color-border, #ccc));' +
  'border-radius:var(--a2ui-border-radius, 0.25rem);background:none;color:inherit;' +
  'padding:0 var(--a2ui-spacing-s, 0.5rem);cursor:pointer;font:inherit;'
</script>

<template>
  <div class="a2ui-vue-error" :style="baseStyle" role="alert">
    <span>Component "{{ componentId }}" failed to render.</span>
    <button type="button" :style="buttonStyle" @click="emit('retry')">Retry</button>
  </div>
</template>
