<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ value: unknown; lines?: boolean }>()
const rows = computed(() =>
  (JSON.stringify(props.value, null, 2) ?? 'null')
    .replace(/\[\n\s+("[^"\n]*")\n\s+\]/g, '[$1]')
    .split('\n')
    .map((line) =>
      line.split(/("(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?|true|false|null)/g).map((token, i, parts) => ({
        token,
        kind: i % 2 === 0 ? '' : parts[i + 1]?.startsWith(':') ? 'key' : token[0] === '"' ? 'string' : 'number',
      })),
    ),
)
</script>

<template>
  <pre
    class="json-view"
    :class="{ numbered: lines }"
    tabindex="0"
  ><code><span v-for="(row, i) in rows" :key="i" class="json-line"><span v-for="({ token, kind }, j) in row" :class="kind" :key="`${j}:${token}`">{{ token }}</span></span></code></pre>
</template>
