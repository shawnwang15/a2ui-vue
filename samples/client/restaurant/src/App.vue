<script setup lang="ts">
import { computed, onUnmounted, ref, useTemplateRef, watch } from 'vue'
import { A2uiSurface, useA2ui, useA2uiTheme } from 'a2ui-vue'
import { agent, type Reply } from './client'

const { theme, setTheme, surfaces } = useA2ui()
const { themeClass, themeStyle } = useA2uiTheme()

// The screen is whatever the agent answered last: its surfaces, plus plain text when there is no surface.
const reply = ref<Reply>()
const draft = ref('Top 5 Chinese restaurants in New York.')
const busy = ref(false)
const failure = ref<string>()
const input = useTemplateRef<HTMLInputElement>('input')

const hasContent = computed(() => surfaces.value.length > 0 || Boolean(reply.value?.text))

const isDark = computed(() => theme.value.mode === 'dark')
const colorScheme = computed(() => {
  if (theme.value.mode === 'system') return 'light dark'
  return theme.value.mode
})

const LOADING_TEXTS = [
  'Finding the best spots for you…',
  'Checking reviews…',
  'Looking for open tables…',
  'Almost there…',
]
const loadingText = ref(LOADING_TEXTS[0])
let loadingTimer: number | undefined

watch(busy, (value) => {
  window.clearInterval(loadingTimer)
  if (value) {
    let index = 0
    loadingText.value = LOADING_TEXTS[0]
    loadingTimer = window.setInterval(() => {
      index = (index + 1) % LOADING_TEXTS.length
      loadingText.value = LOADING_TEXTS[index]
    }, 2000)
  }
})

onUnmounted(() => {
  window.clearInterval(loadingTimer)
  agent.onReply = undefined
  agent.onBusyChange = undefined
  agent.onError = undefined
})

// Answers to both typed queries and surface action clicks (`Book Now`, `Submit Reservation`).
agent.onReply = (value) => {
  reply.value = value
}
agent.onBusyChange = (value) => {
  busy.value = value
}
agent.onError = (message) => {
  failure.value = message
}

async function submit(): Promise<void> {
  const text = draft.value.trim()
  if (!text || busy.value) {
    return
  }
  await agent.send(text)
  input.value?.focus()
}

function toggleTheme(): void {
  setTheme({ ...theme.value, mode: isDark.value ? 'light' : 'dark' })
}
</script>

<template>
  <div class="shell" :class="themeClass" :style="[themeStyle, { colorScheme }]">
    <button class="shell__theme" type="button" @click="toggleTheme">
      {{ isDark ? 'Light' : 'Dark' }}
    </button>

    <main class="shell__main">
      <img v-if="!hasContent" class="shell__hero" src="/hero.png" alt="" />
      <h1 class="shell__title">Restaurant Finder</h1>

      <form class="ask" @submit.prevent="submit">
        <input
          ref="input"
          v-model="draft"
          class="ask__input"
          type="text"
          autocomplete="off"
          aria-label="Ask the restaurant finder"
          :disabled="busy"
        />
        <button class="ask__submit" type="submit" :disabled="busy || draft.trim() === ''">Ask</button>
      </form>

      <p v-if="busy" class="shell__status" role="status">{{ loadingText }}</p>

      <!-- Hidden, not removed, while the agent works: if the request fails, the screen is still there. -->
      <section v-show="!busy" class="content">
        <p v-if="reply?.text" class="content__text">{{ reply.text }}</p>
        <A2uiSurface v-for="surface in surfaces" :key="surface.id" :surface-id="surface.id" />
      </section>

      <p v-if="failure" class="shell__error" role="alert">{{ failure }}</p>
    </main>
  </div>
</template>

<style scoped>
.shell {
  min-height: 100vh;
  background: var(--restaurant-background, light-dark(#f7f7fb, #15171c));
  color: light-dark(#1f2430, #e6e8ee);
  font-family: 'Outfit', system-ui, -apple-system, 'Segoe UI', sans-serif;
}

.shell__main {
  box-sizing: border-box;
  max-width: 720px;
  margin: 0 auto;
  padding: 48px 16px 64px;
}

.shell__hero {
  display: block;
  width: min(100%, 480px);
  height: auto;
  margin: 0 auto 16px;
  border-radius: 16px;
}

.shell__title {
  margin: 0 0 24px;
  text-align: center;
  font-size: 28px;
  font-weight: 500;
}

.shell__theme {
  position: fixed;
  top: 16px;
  right: 16px;
  padding: 6px 12px;
  border: 1px solid light-dark(rgba(217, 220, 229, 0.8), rgba(44, 48, 58, 0.8));
  border-radius: 999px;
  background: light-dark(rgba(255, 255, 255, 0.85), rgba(28, 31, 38, 0.85));
  backdrop-filter: blur(8px);
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
}

.ask {
  display: flex;
  gap: 8px;
}

.ask__input {
  flex: 1;
  min-width: 0;
  padding: 12px 20px;
  border: 1px solid light-dark(rgba(217, 220, 229, 0.9), rgba(51, 65, 85, 0.9));
  border-radius: 999px;
  background: light-dark(rgba(255, 255, 255, 0.85), rgba(30, 41, 59, 0.85));
  color: inherit;
  font: inherit;
}

.ask__input:focus-visible,
.ask__submit:focus-visible,
.shell__theme:focus-visible {
  outline: 2px solid var(--a2ui-color-primary);
  outline-offset: 2px;
}

.ask__submit {
  padding: 12px 24px;
  border: 0;
  border-radius: 999px;
  background: var(--a2ui-button-background, var(--a2ui-color-primary));
  box-shadow: var(--a2ui-button-box-shadow, none);
  color: light-dark(#1f2430, #ffffff);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
}

.ask__submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.shell__error,
.shell__status {
  margin: 16px 0;
  font-size: 14px;
}

.shell__error {
  padding: 12px 16px;
  border-radius: 12px;
  background: light-dark(rgba(217, 45, 32, 0.08), rgba(249, 112, 102, 0.14));
  color: light-dark(#b42318, #f97066);
}

.shell__status {
  color: light-dark(#6b7280, #9aa1b1);
}

.content {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 24px 0 0;
}

.content__text {
  margin: 0;
  white-space: pre-wrap;
}
</style>
