<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { A2uiChild, ButtonApi, useA2uiComponent } from 'a2ui-vue'

const { bound, weightStyle, setAccessibilityTarget, setValidationErrorsTarget } = useA2uiComponent(ButtonApi)

const button = useTemplateRef<HTMLButtonElement>('button')
const errors = useTemplateRef<HTMLElement>('errors')

// The host element gets the ARIA attributes; these say which elements they belong to.
watch(button, (element) => setAccessibilityTarget(element ?? null), { flush: 'post' })
watch(errors, (element) => setValidationErrorsTarget(element ?? null), { flush: 'post' })
</script>

<template>
  <div class="vue-button" :style="weightStyle">
    <button
      ref="button"
      class="vue-button__element"
      :class="`vue-button__element--${bound.variant ?? 'default'}`"
      :disabled="bound.isValid === false"
      @click="bound.action?.()"
    >
      <A2uiChild :child="bound.child" />
    </button>
    <p v-if="bound.validationErrors?.length" ref="errors" class="vue-button__errors">
      {{ bound.validationErrors.join(' ') }}
    </p>
  </div>
</template>

<style scoped>
.vue-button {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  min-width: 0;
}

.vue-button__element {
  padding: 8px 16px;
  border: 1px solid var(--a2ui-color-primary);
  border-radius: var(--a2ui-border-radius, 8px);
  background: transparent;
  color: var(--a2ui-color-primary);
  font: inherit;
  cursor: pointer;
}

.vue-button__element--primary {
  background: var(--a2ui-color-primary);
  color: #fff;
}

.vue-button__element--borderless {
  border-color: transparent;
}

.vue-button__element:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.vue-button__errors {
  margin: 0;
  color: #d92d20;
  font-size: 12px;
}
</style>
