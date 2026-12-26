<script setup lang="ts">
import { computed, useId, useTemplateRef, watch } from 'vue'
import { TextFieldApi, useA2uiComponent } from 'a2ui-vue'

const { bound, setAccessibilityTarget, setValidationErrorsTarget } = useA2uiComponent(TextFieldApi)
const labelId = useId()
const input = useTemplateRef<HTMLInputElement>('input')
const area = useTemplateRef<HTMLTextAreaElement>('area')
const errors = useTemplateRef<HTMLElement>('errors')
const isLongText = computed(() => bound.value.variant === 'longText')
const inputType = computed(() =>
  bound.value.variant === 'number' ? 'number' : bound.value.variant === 'obscured' ? 'password' : 'text',
)

watch([input, area], ([field, multi]) => setAccessibilityTarget(field ?? multi ?? null), { flush: 'post' })
watch(errors, (element) => setValidationErrorsTarget(element ?? null), { flush: 'post' })

function onInput(event: Event): void {
  bound.value.setValue((event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="docs-vue-field">
    <label v-if="bound.label" class="docs-vue-field__label" :for="labelId">{{ bound.label }}</label>
    <textarea
      v-if="isLongText"
      :id="labelId"
      ref="area"
      class="docs-vue-field__control"
      :value="bound.value ?? ''"
      :placeholder="bound.placeholder"
      @input="onInput"
    ></textarea>
    <input
      v-else
      :id="labelId"
      ref="input"
      class="docs-vue-field__control"
      :type="inputType"
      :value="bound.value ?? ''"
      :placeholder="bound.placeholder"
      @input="onInput"
    />
    <p v-if="bound.validationErrors?.length" ref="errors" class="docs-vue-field__errors">
      {{ bound.validationErrors.join(' ') }}
    </p>
  </div>
</template>

<style scoped>
.docs-vue-field {
  display: grid;
  gap: 6px;
  font-size: 14px;
}
.docs-vue-field__control {
  border: 1px solid #c48361;
  background: transparent;
  color: inherit;
  padding: 12px;
  border-radius: 12px;
  min-width: 0;
  font: inherit;
}
</style>
