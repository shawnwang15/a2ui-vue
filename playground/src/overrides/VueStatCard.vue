<script setup lang="ts">
import { useA2uiComponent } from 'a2ui-vue'
import { StatCardApi } from './vueStatCard'

const { bound, weightStyle } = useA2uiComponent(StatCardApi)

const TREND = { up: '▲', down: '▼', flat: '■' } as const
</script>

<template>
  <div class="stat-card" :style="weightStyle">
    <span class="stat-card__title">{{ bound.title }}</span>
    <strong class="stat-card__value">{{ bound.value }}</strong>
    <span v-if="bound.trend" class="stat-card__trend" :class="`stat-card__trend--${bound.trend}`">
      {{ TREND[bound.trend] }}
    </span>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  border: 1px solid var(--a2ui-color-primary);
  border-radius: var(--a2ui-border-radius, 8px);
}

.stat-card__title {
  font-size: 14px;
  opacity: 0.7;
}

.stat-card__value {
  font-size: 28px;
}

.stat-card__trend--up {
  color: #12b76a;
}

.stat-card__trend--down {
  color: #d92d20;
}
</style>
