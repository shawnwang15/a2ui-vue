<script setup lang="ts">
import { useA2uiComponent } from 'a2ui-vue'
import { BadgeApi } from './badgeApi'

const { bound } = useA2uiComponent(BadgeApi)
</script>

<template>
  <span class="badge" :class="`badge--${bound.tone ?? 'accent'}`">{{ bound.text }}</span>
</template>

<style scoped>
.badge {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.badge--accent {
  background: var(--a2ui-color-primary);
  color: #fff;
}

.badge--neutral {
  background: rgba(128, 128, 128, 0.2);
}
</style>
