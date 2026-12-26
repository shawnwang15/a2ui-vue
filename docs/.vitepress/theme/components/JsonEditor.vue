<script setup lang="ts">
import MessageInspector from './MessageInspector.vue'

defineProps<{
  source: string
}>()

const emit = defineEmits<{
  run: [text: string]
  input: []
}>()
</script>

<template>
  <MessageInspector :source="source" editable @run="emit('run', $event)" @input="emit('input')" />
</template>
