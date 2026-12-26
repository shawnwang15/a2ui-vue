# Getting started

a2ui-vue is a Vue 3 renderer for [A2UI 1.0](https://a2ui.org/specification/v1.0-a2ui/). An agent describes a UI as
JSON messages, and the renderer turns them into live components inside your application. The protocol itself is handled
by the official [`@a2ui/web_core`](https://www.npmjs.com/package/@a2ui/web_core); a2ui-vue only renders.

## Install

```bash
npm install a2ui-vue zod
```

Vue 3.5 or newer is required. `zod` is a peer dependency: you need it to write schemas for components of your own.

## Render a surface

Install the runtime with the plugin. It creates one client per application, registers the official basic catalog and
injects the catalog's styles.

```ts
// main.ts
import { createApp } from 'vue'
import { createA2ui } from 'a2ui-vue'
import App from './App.vue'

const app = createApp(App)

app.use(
  createA2ui({
    // Everything the renderer sends to the agent: actions, function calls, errors.
    onOutbound: (message) => sendToAgent(message),
  }),
)

app.mount('#app')
```

```vue
<!-- App.vue -->
<script setup lang="ts">
import { A2uiSurface, useA2ui } from 'a2ui-vue'

const { client, surfaces } = useA2ui()

// Messages from the agent, exactly as they arrived.
client.processMessages([
  {
    version: '1.0',
    createSurface: {
      surfaceId: 'main',
      catalogId: 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json',
      components: [{ id: 'root', component: 'Text', text: { '@path': '/title' } }],
      dataModel: { title: 'Hello from the agent' },
    },
  },
])
</script>

<template>
  <A2uiSurface v-for="surface in surfaces" :key="surface.id" :surface-id="surface.id" />
</template>
```

<ClientOnly><LiveDemo name="hello" /></ClientOnly>

`surfaces` lists every surface the agent created, in that order. `<A2uiSurface>` renders one of them and follows its
changes, so there is nothing to refresh by hand.

## Load the icon font

The official `Icon` component draws each name as a Material Icons ligature. a2ui-vue does not bundle that font: load
it in the application, or icons appear as words such as `check` and overlap nearby text.

```bash
npm install material-icons
```

```ts
// main.ts
import 'material-icons/iconfont/filled.css'
```

A Google Fonts stylesheet for Material Icons or Material Symbols works as well. The playground and the gallery sample
already import the local font.

## Feed messages from an agent

`client.processMessages()` takes one message, an array of messages, or `{ "messages": [...] }`. It applies them at once
and returns the ones the renderer rejected, so nothing an agent sends can throw in your application:

```ts
const rejected = client.processMessages(payload)
for (const error of rejected) {
  console.warn(error.error.code, error.error.message)
}
```

How you receive the messages is up to you: HTTP, WebSocket, SSE or A2A. The renderer has no transport of its own. The
[restaurant finder sample](/en/v1/samples/restaurant-finder) shows the A2A case.

## Send things back to the agent

Whatever the renderer emits goes to the `onOutbound` handler you pass to `createA2ui`: the actions a user triggers, the
function calls only the agent can answer, the results of functions the agent asked the renderer to run, and errors.
Forward them to your agent over the same channel the messages came from.

Without an `onOutbound` handler nothing leaves the renderer: actions are dropped, a function the renderer does not
implement fails locally, and the result of a `callRendererFunction` never reaches the agent (the renderer warns once in
the console when that happens).

## Tell the agent what you support

An agent writes against the catalogs you hold. `client.getRendererCapabilities()` names them, keyed by protocol
version:

```ts
// { '1.0': { supportedCatalogIds: ['https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json'] } }
const capabilities = client.getRendererCapabilities()
```

Send it with your requests. Over A2A it travels as `metadata.a2uiRendererCapabilities` on each message, as the
[A2UI extension](https://a2ui.org/specification/v1.0-a2ui-extension-specification/) describes.

## Sync the data model back to the agent

An agent asks for a surface's data model with `sendDataModel: true` on `createSurface`. From then on every message the
renderer sends it, whether an action, a function result, an error or the user's text, carries `a2uiRendererDataModel`.
`client.getRendererMetadata()` returns both metadata entries at once:

```ts
// { a2uiRendererCapabilities: {...}, a2uiRendererDataModel?: { version: '1.0', surfaces: { form: {...} } } }
const metadata = client.getRendererMetadata()
```

- While no surface sets `sendDataModel`, only `a2uiRendererCapabilities` is there.
- The result is a snapshot. In `onOutbound`, call it before the first `await`: the agent reads it as the state at the
  time of the message.
- A data model may only reach the agent that created its surface. When several agents share one client, pass the
  receiving agent's surfaces: `client.getRendererMetadata({ surfaceIds })`.

## Where to go next

- [Messages and surfaces](/en/v1/guide/messages): what an agent can send and what the renderer does with it
- [Components, catalogs and theming](/en/v1/guide/components): how to replace a component with your own
- [Restaurant finder sample](/en/v1/samples/restaurant-finder): an agent and a Vue shell over A2A
