<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { A2uiChild, ButtonApi, useA2uiComponent } from 'a2ui-vue'

const { bound, setAccessibilityTarget, setValidationErrorsTarget } = useA2uiComponent(ButtonApi)
const button = useTemplateRef<HTMLButtonElement>('button')
const errors = useTemplateRef<HTMLElement>('errors')

watch(button, (element) => setAccessibilityTarget(element ?? null), { flush: 'post' })
watch(errors, (element) => setValidationErrorsTarget(element ?? null), { flush: 'post' })
</script>

<template>
  <div class="docs-vue-button">
    <button
      ref="button"
      class="docs-vue-button__control"
      :class="`docs-vue-button__control--${bound.variant ?? 'default'}`"
      :disabled="bound.isValid === false"
      type="button"
      @click="bound.action?.()"
    >
      <A2uiChild :child="bound.child" />
    </button>
    <p v-if="bound.validationErrors?.length" ref="errors" class="docs-vue-button__errors">
      {{ bound.validationErrors.join(' ') }}
    </p>
  </div>
</template>

<style scoped>
.docs-vue-button__control {
  width: 100%;
  padding: 12px;
  background: #984125;
  border-radius: 28px;
  color: white;
  font: inherit;
  cursor: pointer;
}
.docs-vue-button__control:disabled {
  opacity: 0.5;
  cursor: default;
}
.docs-vue-button__control :deep(.a2ui-text) {
  color: white;
}
.docs-vue-button__errors {
  font-size: 14px;
}
</style>
