# Restaurant finder

An agent and a Vue shell that talk standard A2A with the
[A2UI 1.0 extension](https://a2ui.org/specification/v1.0-a2ui-extension-specification/). Because the transport is the
standard one, the shell works with any agent that implements the extension, including the official Python restaurant
finder.

## Run

```bash
pnpm install
pnpm build:lib          # the shell consumes the built package
pnpm dev:agent          # the agent, on http://localhost:10002
pnpm dev:restaurant     # the shell, on http://localhost:4001
```

No model is needed: without an `LLM_API_KEY` the agent answers from the surfaces stored in `examples/1.0`, so the
whole round trip works offline. Ask for restaurants, pick one, book a table, submit the booking.

To answer from a model, copy `samples/agent/restaurant_finder/.env.example` to `.env` and point it at an
OpenAI-compatible endpoint.

## What goes over the wire

1. The agent's card, at `/.well-known/agent-card.json`, advertises the extension and the catalogs it can write.
1. With every request the shell sends `client.getRendererMetadata()` as `metadata`: `a2uiRendererCapabilities` tells
   the agent which catalogs the renderer holds, and `a2uiRendererDataModel` carries the current data model of each
   surface created with `sendDataModel: true`.
1. The agent answers a `message/send` with a task whose parts hold text and A2UI messages. The A2UI parts are data
   parts with the MIME type `application/a2ui+json`.
1. The shell applies them with `client.processMessages()` and renders one `<A2uiSurface>` per surface. An answer that creates a surface replaces the previous screen: the agent never sends `deleteSurface`, so the shell deletes the old surfaces itself.
1. What the renderer emits, such as the `book_restaurant` and `submit_booking` actions, goes back to the agent in a data
   part of the next `message/send`, with the task's `contextId`.

In development the shell calls the agent under `/a2a`, which its Vite dev server proxies. Set `A2A_AGENT_URL` to
proxy to another agent, or `VITE_AGENT_URL` to call one directly.

## Where things live

| Path                                  | Role                                                             |
| ------------------------------------- | ---------------------------------------------------------------- |
| `samples/shared`                      | The A2A client, and the helpers that read and write A2UI parts   |
| `samples/client/restaurant/src/client.ts` | Creates the shared client with the outbound handler, sends the user's text, applies the agent's messages, and forwards actions |
| `samples/client/restaurant/src/App.vue` | The screen: shows the latest answer only, hides it behind a loading hint while the agent works, and reports errors |
| `samples/client/restaurant/src/theme.ts` | Official Restaurant Finder `--a2ui-*` theme tokens and background gradient |
| `samples/client/restaurant/src/main.ts` | Installs Markdown rendering and `createA2ui` with the shared client and theme |
| `samples/agent/restaurant_finder/src` | The agent: A2A server, prompt, model call, retry loop, and templates |
| `samples/agent/restaurant_finder/examples/1.0` | Official 1.0 templates (used as few-shot model templates and no-model surfaces) |
