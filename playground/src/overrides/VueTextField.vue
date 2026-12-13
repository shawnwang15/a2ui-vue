<script setup lang="ts">
import { computed, useId, useTemplateRef, watch } from 'vue'
import { TextFieldApi, useA2uiComponent } from 'a2ui-vue'

const { bound, weightStyle, setAccessibilityTarget, setValidationErrorsTarget } = useA2uiComponent(TextFieldApi)

const labelId = useId()
const input = useTemplateRef<HTMLInputElement>('input')
const area = useTemplateRef<HTMLTextAreaElement>('area')
const errors = useTemplateRef<HTMLElement>('errors')

const isLongText = computed(() => bound.value.variant === 'longText')
const inputType = computed(() =>
  bound.value.variant === 'number' ? 'number' : bound.value.variant === 'obscured' ? 'password' : 'text',
)
const validationErrors = computed(() => bound.value.validationErrors ?? [])

watch([input, area], ([field]) => setAccessibilityTarget(field ?? null), { flush: 'post' })
watch(errors, (element) => setValidationErrorsTarget(element ?? null), { flush: 'post' })

function onInput(event: Event): void {
  bound.value.setValue((event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="vue-field" :style="weightStyle">
    <label v-if="bound.label" class="vue-field__label" :for="labelId">{{ bound.label }}</label>
    <textarea
      v-if="isLongText"
      :id="labelId"
      ref="area"
      class="vue-field__control"
      :value="bound.value ?? ''"
      :placeholder="bound.placeholder"
      @input="onInput"
    ></textarea>
    <input
      v-else
      :id="labelId"
      ref="input"
      class="vue-field__control"
      :type="inputType"
      :value="bound.value ?? ''"
      :placeholder="bound.placeholder"
      @input="onInput"
    />
    <p v-if="validationErrors.length" ref="errors" class="vue-field__errors">{{ validationErrors.join(' ') }}</p>
  </div>
</template>

<style scoped>
.vue-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.vue-field__label {
  font-size: 14px;
}

.vue-field__control {
  box-sizing: border-box;
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--a2ui-color-primary);
  border-radius: var(--a2ui-border-radius, 8px);
  background: transparent;
  color: inherit;
  font: inherit;
}

.vue-field__errors {
  margin: 0;
  color: #d92d20;
  font-size: 12px;
}
</style>
