---
title: Connecting an agent
chapter: '03 / 04'
description: Follow a local booking flow, run the A2A sample or connect your own transport.
---

# Connecting an agent

The renderer doesn't open a connection. Your app feeds incoming A2UI messages to `processMessages()` and forwards messages from `onOutbound` to the server.

## Try the local flow {#local}

Pick a restaurant, fill out the form and submit. A function in the browser stands in for an agent. No reservation is made.

<ClientOnly><ExampleViewer name="agent-lab" /></ClientOnly>

**Events** records two clicks: `book_restaurant` asks for the form and `submit_booking` submits it. **Messages** shows the list, form and confirmation sent by the simulated agent. Each transition uses `deleteSurface` to remove the old view first.

## Run the A2A sample {#sample}

Run `pnpm install` and `pnpm build:lib` from the 1.0 repository root. Open two terminals at the same location and run one command in each:

```sh
# Terminal 1: leave the agent running
pnpm dev:agent
```

```sh
# Terminal 2: start the Vue app
pnpm dev:restaurant
```

Open `http://localhost:4001` and try `Find a restaurant`. The dev proxy connects to the agent on port 10002. Without `LLM_API_KEY` the agent uses saved replies, but the A2A requests still cross the network.

## Connect your own backend {#transport}

This is an alternative, **not the A2A sample endpoint**. Suppose your `POST /agent` accepts `metadata` on the first request and an additional `message` thereafter. It returns A2UI messages or HTTP 204. Pass this `client` to the [application plugin](/en/v1/api/#plugin) and render its `surfaces` instead of creating another client.

```ts
import { createA2uiClient, type A2uiOutboundMessage } from 'a2ui-vue'

const client = createA2uiClient({
  onOutbound(message) {
    void request(message).catch(console.error)
  },
  onError: ({ error }) => console.warn(error.code, error.message),
})

async function request(message?: A2uiOutboundMessage) {
  const metadata = client.getRendererMetadata()
  const response = await fetch('/agent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, metadata }),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  if (response.status !== 204) client.processMessages(await response.json())
}

void request().catch(console.error)
```

- Read `getRendererMetadata()` before the first `await` to capture state at click time. Only surfaces with `sendDataModel: true` contribute data. When sharing a client across agents, limit the snapshot to the recipient's `{ surfaceIds }`.
- Keep the current view on transport failure and offer a retry. `processMessages()` returns **errors for rejected messages**. Valid updates in the batch can still take effect.
- A2A wraps messages in data parts. See the [A2UI extension specification](https://a2ui.org/specification/v1.0-a2ui-extension-specification/).
