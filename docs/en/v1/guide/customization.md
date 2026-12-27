---
title: Customizing the UI
chapter: '04 / 04'
description: Style a surface or replace built-in components with your own Vue components without changing agent messages.
---

# Customizing the UI

Use a theme for brand colors. Replace component implementations when you need buttons or fields from your design system. Neither requires changing the messages the agent sends.

## Change colors and corners {#theme}

Drag the radius slider or switch color modes. Watch the button, then inspect **Messages**. A2UI 1.0 leaves styling to the host app, so there are no theme settings in the message.

<ClientOnly><ExampleViewer name="theme" /></ClientOnly>

Add `:theme="theme"` to the `<A2uiSurface>` in the quickstart and define this in the script:

```ts
import type { A2uiTheme } from 'a2ui-vue'

const theme: A2uiTheme = {
  primaryColor: '#08745c',
  mode: 'system',
  tokens: { '--a2ui-button-border-radius': '18px' },
}
```

For an app-wide theme, pass `createA2ui({ theme })`. Replace it later with `useA2ui().setTheme()`.

## Use your own Vue components {#override}

Enter a name, switch between **Custom Vue components** and **Official components**, then submit. The name stays in place and both implementations emit `greet`.

<ClientOnly><ExampleViewer name="custom" /></ClientOnly>

A **catalog** is the set of components, properties and functions that the agent and renderer agree to use. To replace `Button`, first create `VueButton.vue`. Keep its child content with `bound.child`, invoke its action with `bound.action` and disable it when `isValid` is false.

```vue
<script setup lang="ts">
import { A2uiChild, ButtonApi, useA2uiComponent } from 'a2ui-vue'

const { bound } = useA2uiComponent(ButtonApi)
</script>

<template>
  <button type="button" :disabled="bound.isValid === false" @click="bound.action?.()">
    <A2uiChild :child="bound.child" />
  </button>
</template>
```

Register the implementation with the existing `ButtonApi`. Replace the client setup in the quickstart with:

```ts
import {
  basicCatalog, ButtonApi, createA2uiClient,
  defineVueComponent, extendCatalog,
} from 'a2ui-vue'
import VueButton from './VueButton.vue'

const catalog = extendCatalog(basicCatalog, {
  components: [defineVueComponent(ButtonApi, VueButton)],
})
const client = createA2uiClient({
  catalogs: [catalog],
  onOutbound: message => console.log(message),
})
```

To use a component library, replace the native button with its equivalent and forward the click and disabled state. Open **Vue** in the [custom components example](/en/v1/examples/?example=custom) for input bindings, validation and accessibility targets.

## Need a new component type? {#catalog}

Keep the catalog ID when only the implementation changes. That needs no Zod install. Use a new ID for a new type like `Badge` or a change to the property contract.

1. Define the component API with Zod and pair it with a Vue implementation using `defineVueComponent`.
2. Build a separate catalog with `createVueCatalog` and pass it alongside `basicCatalog` in the client's `catalogs` option.
3. Have the agent select it with `@catalogId` on the component. Alternatively, use `extendCatalog` with a new `catalogId` to combine the built-ins and your additions.

### Choosing a Zod version {#zod}

The official core, `@a2ui/web_core`, works with **Zod 3** schemas, so write component APIs with Zod 3. a2ui-vue doesn't list Zod as a dependency, so whichever version your project has installs cleanly.

- **Your project has no Zod:** install Zod 3 and import it as usual.

  ```sh
  pnpm add zod@^3.25.76
  ```

  ```ts
  import { z } from 'zod'
  ```

- **Your project already uses Zod 4:** don't downgrade. Zod 4 ships a Zod 3 subpath. Import from it only in the files that define A2UI components, and keep using `zod` everywhere else:

  ```ts
  import { z } from 'zod/v3'
  ```

For a working `Badge`, see `samples/client/gallery` in the repository. Build the library and run `pnpm dev:gallery`.
