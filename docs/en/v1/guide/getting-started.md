---
title: Getting started
chapter: '01 / 04'
description: Render a booking card in Vue 3 and capture its button event without a server or model.
---

# Getting started

Click **Book**. Under **Events**, look for `book_restaurant` and the restaurant name. A single local JSON message builds the card. No agent or API key is involved.

<ClientOnly><ExampleViewer name="getting-started" /></ClientOnly>

## 1. Prepare a Vue project {#install}

Use **Vue 3.5+**. This guide targets A2UI **1.0**. Install `a2ui-vue` in your project root. To explore without installing anything, open [Examples](/en/v1/examples/).

<PackageInstall />

Rendering the built-in components needs no extra Zod install. You only need it when you add component types of your own; see [Customizing the UI](/en/v1/guide/customization#catalog).

## 2. Replace App.vue {#first-surface}

In a fresh project, replace `src/App.vue` with the following component. In an existing app, mount it as a separate component. You don't need to change the entry point.

```vue [App.vue]
<script setup lang="ts">
import { onUnmounted, shallowRef } from 'vue'
import {
  A2uiSurface, BASIC_CATALOG_ID, createA2uiClient,
  type A2uiOutboundMessage,
} from 'a2ui-vue'

const last = shallowRef<A2uiOutboundMessage>()
const client = createA2uiClient({
  onOutbound(message) { last.value = message },
})

client.processMessages({
  version: '1.0',
  createSurface: {
    surfaceId: 'dinner',
    catalogId: BASIC_CATALOG_ID,
    components: [
      { id: 'root', component: 'Card', child: 'column' },
      { id: 'column', component: 'Column', children: ['name', 'book'] },
      { id: 'name', component: 'Text', text: { '@path': '/name' } },
      {
        id: 'book', component: 'Button', child: 'book_label', variant: 'primary',
        action: { event: {
          name: 'book_restaurant',
          context: { restaurantName: { '@path': '/name' } },
        } },
      },
      { id: 'book_label', component: 'Text', text: 'Book' },
    ],
    dataModel: { name: 'Lakeside' },
  },
})

onUnmounted(() => client.dispose())
</script>

<template>
  <A2uiSurface :client="client" surface-id="dinner" />
  <pre v-if="last">{{ last }}</pre>
</template>
```

Start the Vue dev server. Click **Book** and look below the card for an event with `action.context.restaurantName` set to `Lakeside`. Nothing is sent over the network.

## 3. Change one value {#change}

Change `dataModel.name` to `Ocean Café`, save, then click **Book** again. Both the card and the event now use the new name.

- `createSurface` creates a region of UI. Its `surfaceId` must match the `surface-id` in your template.
- `root` starts the component tree. Follow `child` and `children` to find the text and button.
- Both `@path` expressions read `/name`. One displays it; the other supplies the event context when you click.

This component owns its client and disposes it on unmount. For shared state across pages, use the [application plugin](/en/v1/api/#plugin).
