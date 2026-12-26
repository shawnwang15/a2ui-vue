---
title: API reference
description: Client options, Vue integration, messages, catalogs, themes and troubleshooting.
---

# API reference

Import these APIs from `a2ui-vue`. Create a client for a standalone view or install the Vue plugin to share state across components.

## Create a client {#client}

`createA2uiClient(options?)` and `new A2uiClient(options?)` each return an independent `A2uiClient`. See [Getting started](/en/v1/guide/getting-started#first-surface).

| Option | Purpose and default |
| --- | --- |
| `catalogs` | Defaults to `[basicCatalog]`. An explicit array replaces that default. |
| `validation` | Defaults to `relaxed`, allowing referenced children to arrive later. Accepts `strict` or a validation configuration. |
| `onOutbound(message)` | Actions, function requests, responses and errors. Without it, actions are dropped. |
| `onError(error)` | Rejections and runtime errors. Inspect `error.error.code`. |
| `onWarning(warning)` | Non-fatal issues such as a missing data binding. |

## Application plugin {#plugin}

Register `createA2ui(options?)` in the entry point. Pass client options **or** reuse a client with `createA2ui({ client })`, never both. The plugin disposes only clients it creates.

```ts
import { createApp } from 'vue'
import { createA2ui } from 'a2ui-vue'
import App from './App.vue'

createApp(App)
  .use(createA2ui({ onOutbound: message => console.log(message) }))
  .mount('#app')
```

In `App.vue`, read the shared client with `useA2ui()` and render one surface per ID:

```vue
<script setup lang="ts">
import { A2uiSurface, BASIC_CATALOG_ID, useA2ui } from 'a2ui-vue'

const { client, surfaces } = useA2ui()
client.processMessages({
  version: '1.0',
  createSurface: {
    surfaceId: 'welcome', catalogId: BASIC_CATALOG_ID,
    components: [{ id: 'root', component: 'Text', text: 'Hello Vue!' }],
  },
})
</script>

<template>
  <A2uiSurface v-for="s in surfaces" :key="s.id" :surface-id="s.id" />
</template>
```

## Vue components {#components}

| API | Usage |
| --- | --- |
| `useA2ui()` | Returns `client`, reactive `surfaces` and `theme`, and `setTheme`. Requires an injected runtime. |
| `A2uiSurface` | Requires `surface-id`. Pass `:client` without a plugin, or `:theme` for a local override. Slots: `#empty`, `#loading`, `#error`. |
| `A2uiChild` | Render a referenced child in a custom component with `<A2uiChild :child="bound.child" />`. |

## Messages and state {#messages}

`client.processMessages(payload)` accepts a message, an array or `{ messages: [...] }`. It synchronously returns `RendererErrorMessage[]`. An empty array means no messages were rejected.

`await client.processMessagesAsync(payload)` waits for the batch's `callRendererFunction` requests and returns **`RendererFunctionResponseMessage[]`**. Rejections go to `onError` and `onOutbound`, not the result array.

| Call | Result |
| --- | --- |
| `client.getSurface(id)` | A `SurfaceModel` or `undefined` |
| `client.getSurfaces()` | A read-only map keyed by ID |
| `client.deleteSurface(id)` | Remove one surface |
| `client.clearSurfaces()` | Remove all surfaces but keep the client |
| `client.dispose()` | End the client lifecycle and release subscriptions and resources |

## Themes and components {#customization}

`A2uiTheme` accepts `primaryColor`, `mode` (default `system`) and `tokens` (`--a2ui-*` CSS variables). `useA2uiTheme()` returns the computed `themeClass` and `themeStyle`.

```ts
const { setTheme } = useA2ui()
setTheme({ mode: 'dark', primaryColor: '#08745c' })
```

| API | Purpose |
| --- | --- |
| `defineVueComponent(api, component)` | Pair an API and a Vue implementation |
| `extendCatalog(base, options)` | Replace implementations; provide a new `catalogId` when changing the contract |
| `createVueCatalog({ id, components })` | Create a separate catalog |
| `useA2uiComponent(api)` | Access resolved `bound` props, layout styles and accessibility targets |

[See the button override](/en/v1/guide/customization#override)

## Agent integration {#agent}

`client.getRendererMetadata({ surfaceIds })` returns capabilities and optional data model snapshots. Omit the argument to include all surfaces that requested synchronization. [Transport example](/en/v1/guide/connecting-agents#transport)

`callAgentFunction<T>(client, surfaceId, call)` returns a `Promise<T>`. It needs an existing surface, an `onOutbound` handler that forwards requests and an agent returning a matching `agentFunctionResponse`.

```ts
const price = await callAgentFunction<number>(client, 'dinner', {
  '@call': 'fetchPrice', args: { guests: 2 },
})
```

## Troubleshooting {#faq}

### Why is the surface blank?

Confirm the messages are A2UI 1.0, `surface-id` matches `createSurface.surfaceId`, and `<A2uiSurface>` is rendered in the browser.

### Why does a button click do nothing?

Check that you passed `onOutbound`. Without it, actions are dropped.

### Why do icons show as English words?

The official `Icon` needs a Material icon font. Load `material-icons/iconfont/filled.css`.

### How do I use this in Nuxt or SSR?

Render `<A2uiSurface>` inside `<ClientOnly>`, or wait until the client has mounted.

### Why are A2UI 0.9 messages rejected?

a2ui-vue 1.0 accepts `version: "1.0"` only. Stay on `a2ui-vue@0.9.x` for 0.9. See [Migrating from 0.9](/en/v1/guide/migration).

### How do I use my own component library?

Implement the official APIs with `defineVueComponent`, then replace them through `extendCatalog`. See [Customizing the UI](/en/v1/guide/customization).

### My project uses Zod 4. What about schemas for custom components?

`@a2ui/web_core` only accepts Zod 3 schemas. You don't need to downgrade: import `z` from `'zod/v3'` in the files that define A2UI components. See [Choosing a Zod version](/en/v1/guide/customization#zod).
