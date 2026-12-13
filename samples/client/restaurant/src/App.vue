<script setup lang="ts">
import { computed, onUnmounted, ref, useTemplateRef, watch } from 'vue'
import { A2uiSurface, useA2ui, useA2uiTheme } from 'a2ui-vue'
import { agent, type Turn } from './client'

const { theme, setTheme } = useA2ui()
const { themeClass, themeStyle } = useA2uiTheme()

const turns = ref<readonly Turn[]>([])
const draft = ref('Top 5 Chinese restaurants in New York.')
const busy = ref(false)
const failure = ref<string>()
const input = useTemplateRef<HTMLInputElement>('input')

const isDark = computed(() => theme.value.mode === 'dark')
const colorScheme = computed(() => {
  if (theme.value.mode === 'system') return 'light dark'
  return theme.value.mode
})

const LOADING_TEXTS = ['Finding the best spots for you…', 'Checking reviews…', 'Looking for open tables…']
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

onUnmounted(() => window.clearInterval(loadingTimer))

// A turn the agent added by answering an action joins the conversation.
agent.onTurn = (turn) => {
  turns.value = [...turns.value, turn]
}

async function submit(): Promise<void> {
  const text = draft.value.trim()
  if (!text || busy.value) {
    return
  }
  busy.value = true
  failure.value = undefined
  try {
    const turn = await agent.send(text)
    if (turn) {
      turns.value = [...turns.value, turn]
    }
    input.value?.focus()
  } catch (error) {
    failure.value = error instanceof Error ? error.message : String(error)
  } finally {
    busy.value = false
  }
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
      <img v-if="turns.length === 0" class="shell__hero" src="/hero.png" alt="" />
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
      <p v-if="failure" class="shell__error" role="alert">{{ failure }}</p>

      <p v-if="busy" class="shell__status" role="status">{{ loadingText }}</p>

      <ol class="turns">
        <li v-for="turn in turns" :key="turn.id" class="turns__item">
          <p v-if="turn.prompt" class="turns__prompt">{{ turn.prompt }}</p>
          <p v-if="turn.text" class="turns__text">{{ turn.text }}</p>
          <A2uiSurface v-for="surfaceId in turn.surfaceIds" :key="surfaceId" :surface-id="surfaceId" />
        </li>
      </ol>
    </main>
  </div>
</template>

<style scoped>
.shell {
  min-height: 100vh;
  background: light-dark(#f7f7fb, #15171c);
  color: light-dark(#1f2430, #e6e8ee);
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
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
  border: 1px solid light-dark(#d9dce5, #2c303a);
  border-radius: 999px;
  background: light-dark(#ffffff, #1c1f26);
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
  border: 1px solid light-dark(#d9dce5, #2c303a);
  border-radius: 999px;
  background: light-dark(#ffffff, #1c1f26);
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
  background: var(--a2ui-color-primary);
  color: #fff;
  font: inherit;
  cursor: pointer;
}

.ask__submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.shell__error,
.shell__status,
.turns__prompt {
  margin: 16px 0;
  font-size: 14px;
}

.shell__error {
  color: light-dark(#d92d20, #f97066);
}

.shell__status,
.turns__prompt {
  color: light-dark(#6b7280, #9aa1b1);
}

.turns {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.turns__item {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.turns__text {
  margin: 0;
  white-space: pre-wrap;
}
</style>
