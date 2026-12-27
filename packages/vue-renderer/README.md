# a2ui-vue

[![A2UI Protocol](https://img.shields.io/badge/A2UI-1.0-646cff.svg)](https://a2ui.org/)

A **Vue 3 renderer** for the [A2UI 1.0](https://a2ui.org/specification/v1.0-a2ui/) protocol, built on the official
[`@a2ui/web_core`](https://www.npmjs.com/package/@a2ui/web_core). An agent describes a UI as JSON; a2ui-vue turns it
into live components inside a Vue application.

- **Protocol handled by the official core.** Messages, data binding, validation, catalogs and the two RPC directions
  come from `@a2ui/web_core`; a2ui-vue only renders.
- **The official basic catalog renders by default.** Its 18 components are custom elements, so they look and behave
  exactly as in the official Lit, React and Angular renderers.
- **Any Vue component or component library can replace them**, one component at a time, without the agent knowing.

## Install

```bash
npm install a2ui-vue@1
```

Rendering the built-in components needs no Zod. See [Notes](#notes) if you add components of your own.

## Quick start

```ts
// main.ts
import { createApp } from 'vue'
import { createA2ui } from 'a2ui-vue'
import App from './App.vue'

const app = createApp(App)

app.use(
  createA2ui({
    // Everything the renderer sends to the agent: actions, function calls, errors.
    onOutbound: (message) => console.log(message),
  }),
)

app.mount('#app')
```

```vue
<!-- App.vue -->
<script setup lang="ts">
import { A2uiSurface, useA2ui } from 'a2ui-vue'

const { client, surfaces } = useA2ui()

// Messages from the agent, exactly as they arrived. Rejected messages come back as errors.
const errors = client.processMessages([
  {
    version: '1.0',
    createSurface: {
      surfaceId: 'main',
      catalogId: 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json',
      components: [{ id: 'root', component: 'Text', 'text': { '@path': '/title' } }],
      dataModel: { title: 'Hello from the agent' },
    },
  },
])
</script>

<template>
  <A2uiSurface v-for="surface in surfaces" :key="surface.id" :surface-id="surface.id" />
</template>
```

## Replace a component with a Vue component

`defineVueComponent` pairs one of the official component APIs with a Vue component. The component reads its resolved
props with `useA2uiComponent`, and renders the children it refers to with `A2uiChild`.

```vue
<!-- VueButton.vue -->
<script setup lang="ts">
import { A2uiChild, ButtonApi, useA2uiComponent } from 'a2ui-vue'

const { bound, weightStyle } = useA2uiComponent(ButtonApi)
</script>

<template>
  <button
    class="my-button"
    :style="weightStyle"
    :disabled="bound.isValid === false"
    @click="bound.action?.()"
  >
    <A2uiChild :child="bound.child" />
  </button>
</template>
```

```ts
// catalog.ts
import { basicCatalog, ButtonApi, defineVueComponent, extendCatalog } from 'a2ui-vue'
import VueButton from './VueButton.vue'

// Same catalog id: every Button is now a VueButton, and the agent changes nothing.
export const catalog = extendCatalog(basicCatalog, {
  components: [defineVueComponent(ButtonApi, VueButton)],
})
```

```ts
app.use(createA2ui({ catalogs: [catalog], onOutbound }))
```

`bound` holds resolved values, a `setXxx` setter for each bindable property, ready-to-call actions and child
references. It never contains `@path` or `@call`; the component only renders.

To add components of your own instead, give them a catalog of their own:

```ts
import { z } from 'zod' // or 'zod/v3' if your app uses Zod 4
import { basicCatalog, defineVueComponent, extendCatalog } from 'a2ui-vue'

export const catalog = extendCatalog(basicCatalog, {
  catalogId: 'https://example.com/a2ui/acme.json',
  components: [
    defineVueComponent({ name: 'DataTable', schema: z.object({ rows: z.array(z.record(z.string(), z.unknown())) }).strict() }, VueDataTable),
  ],
})
```

An agent then selects it per component with `@catalogId`.

## Theming

A2UI 1.0 carries no theme on the wire; the look belongs to the application that embeds the renderer. Pass a theme to
the plugin and it becomes `--a2ui-*` custom properties for every surface:

```ts
app.use(
  createA2ui({
    theme: { primaryColor: '#0ea5e9', mode: 'dark', tokens: { '--a2ui-border-radius': '12px' } },
    onOutbound,
  }),
)
```

## Notes

- Requires Vue 3.5+ and speaks A2UI `1.0` only. Messages of an earlier version are rejected and reported through
  `onError`.
- Zod is only needed to write schemas for your own components or functions, and `@a2ui/web_core` expects Zod 3
  schemas. Without Zod, install `zod@^3.25.76`. If your app already uses Zod 4, don't downgrade: import `z` from
  `'zod/v3'` in the files that define A2UI components.
- In an SSR application, render `<A2uiSurface>` inside `<ClientOnly>` (Nuxt) or on the client only: the official
  components are custom elements that exist in the browser alone.

## Development

```bash
pnpm install
pnpm --filter a2ui-vue typecheck   # vue-tsc
pnpm --filter a2ui-vue test        # vitest
pnpm --filter a2ui-vue build       # dist/
pnpm --filter a2ui-vue-playground dev
```

## License

[MIT](https://github.com/shawnwang15/a2ui-vue/blob/main/LICENSE)
