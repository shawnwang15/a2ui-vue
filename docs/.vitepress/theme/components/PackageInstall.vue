<script setup lang="ts">
import { computed, ref } from 'vue'
import { useDocsLocale } from '../composables/locale'

const managers = ['npm', 'pnpm', 'yarn', 'bun'] as const
const commands: Record<(typeof managers)[number], string> = {
  npm: 'npm install a2ui-vue@1',
  pnpm: 'pnpm add a2ui-vue@1',
  yarn: 'yarn add a2ui-vue@1',
  bun: 'bun add a2ui-vue@1',
}

const { copy } = useDocsLocale()
const current = ref<(typeof managers)[number]>('pnpm')
const copied = ref(false)
const command = computed(() => commands[current.value])

async function copyCommand(): Promise<void> {
  await navigator.clipboard.writeText(command.value)
  copied.value = true
  window.setTimeout(() => {
    copied.value = false
  }, 1200)
}
</script>

<template>
  <div class="docs-install vp-raw">
    <div class="docs-install__bar" :aria-label="copy.packageManager">
      <button
        v-for="manager in managers"
        :key="manager"
        :aria-pressed="manager === current"
        type="button"
        @click="current = manager"
      >
        {{ manager }}
      </button>
      <button type="button" @click="copyCommand">
        {{ copied ? copy.copied : copy.copy }}
      </button>
    </div>
    <pre><code>{{ command }}</code></pre>
  </div>
</template>

<style scoped>
.docs-install {
  background: var(--vp-code-block-bg);
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
}
.docs-install__bar {
  display: flex;
  gap: 16px;
  font-size: 14px;
  padding: 0 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}
button {
  height: 44px;
}
button:last-child {
  margin-left: auto;
}
button[aria-pressed='true'] {
  color: var(--vp-c-brand-1);
  border-bottom: 2px solid;
}
pre {
  padding: 18px;
  font-size: 13px;
  overflow: auto;
}
</style>
