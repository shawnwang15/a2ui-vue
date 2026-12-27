<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { BASIC_CATALOG_ID, callAgentFunction } from 'a2ui-vue'
import { load, RPC_CATALOG_ID, runtimeContext } from '../runtime'

const price = ref<string>()
const failure = ref<string>()
const busy = ref(false)

const PAYLOAD = {
  version: '1.0',
  createSurface: {
    surfaceId: 'main',
    catalogId: BASIC_CATALOG_ID,
    components: [
      { id: 'root', component: 'Column', children: ['intro', 'quote', 'subscribe'] },
      {
        id: 'intro',
        component: 'Text',
        text: 'The quote below is bound to fetchPrice, a function this renderer leaves to the agent.',
      },
      { id: 'quote', component: 'Text', text: { '@call': 'fetchPrice', args: { symbol: 'A2UI' } } },
      {
        id: 'subscribe',
        component: 'Button',
        child: 'subscribe_label',
        variant: 'primary',
        action: { event: { name: 'subscribe', context: { symbol: 'A2UI' } } },
      },
      { id: 'subscribe_label', component: 'Text', text: 'Subscribe to quotes' },
    ],
  },
}

/** What an agent sends to run a function the renderer implements. */
function callRenderer(): void {
  runtimeContext.client.processMessages({
    version: '1.0',
    callRendererFunction: {
      surfaceId: 'main',
      functionCallId: crypto.randomUUID(),
      callFunction: { '@call': 'shout', catalogId: RPC_CATALOG_ID, args: { text: 'a2ui' } },
    },
  })
}

/** What application code sends when it needs something only the agent knows. */
async function callAgent(): Promise<void> {
  busy.value = true
  failure.value = undefined
  try {
    const value = await callAgentFunction<unknown>(runtimeContext.client, 'main', {
      '@call': 'fetchPrice',
      args: { symbol: 'A2UI' },
    })
    price.value = JSON.stringify(value)
  } catch (error) {
    failure.value = error instanceof Error ? error.message : String(error)
  } finally {
    busy.value = false
  }
}

onMounted(() => load(PAYLOAD))
</script>

<template>
  <div class="page">
    <h1 class="page__title">RPC</h1>
    <p class="page__intro">
      Function calls are two messages each. The playground stands in for the agent and answers after a short delay;
      follow both directions in the log.
    </p>
    <section class="page__section">
      <h2 class="page__heading">Agent → renderer</h2>
      <p class="page__intro">
        <code>callRendererFunction</code> runs a catalog function. Here it upper-cases a string, and the renderer
        answers with <code>rendererFunctionResponse</code>. <code>shout</code> lives in the playground's own catalog and
        declares <code>allowedCallers: 'rendererOrAgent'</code>, so the agent may call it.
      </p>
      <button class="button" @click="callRenderer">Call shout("a2ui")</button>
    </section>
    <section class="page__section">
      <h2 class="page__heading">Renderer → agent</h2>
      <p class="page__intro">
        A binding that calls an unimplemented function, or <code>callAgentFunction</code> from application code, sends
        <code>callAgentFunction</code> and waits for <code>agentFunctionResponse</code>.
      </p>
      <button class="button" :disabled="busy" @click="callAgent">Call fetchPrice("A2UI")</button>
      <p v-if="price" class="page__intro">Resolved with <code>{{ price }}</code></p>
      <p v-if="failure" class="page__problem" role="alert">{{ failure }}</p>
    </section>
  </div>
</template>
