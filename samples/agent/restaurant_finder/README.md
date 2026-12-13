# Restaurant finder agent

A TypeScript restaurant finder agent that speaks standard A2A (`message/send`) with the
[A2UI 1.0 extension](https://a2ui.org/specification/v1.0-a2ui-extension-specification/). It is built on the official
[`@a2ui/agent`](https://www.npmjs.com/package/@a2ui/agent) SDK and answers any renderer that implements the extension,
including the shell in `samples/client/restaurant` and the official Lit, React and Angular shells.

## Run

```bash
pnpm install
pnpm dev:agent            # http://localhost:10002
```

Without an `LLM_API_KEY` the agent answers from the examples in `examples/1.0`, so the whole round trip works with no
model: ask for restaurants, pick one, book a table, submit the booking.

To answer from a model, copy `.env.example` to `.env` and point it at any OpenAI-compatible endpoint:

| Variable        | Default                    | Role                                  |
| --------------- | -------------------------- | ------------------------------------- |
| `LLM_BASE_URL`  | `https://api.openai.com/v1`| Base URL of the chat completion API   |
| `LLM_MODEL`     | `gpt-4.1-mini`             | Model id                              |
| `LLM_API_KEY`   | none                       | Without it the stored examples answer |
| `HOST`, `PORT`  | `localhost`, `10002`       | Where the agent listens               |

## How a request flows

1. The agent card at `/.well-known/agent-card.json` advertises the extension and the catalogs the agent can write.
2. A renderer sends `message/send` with `metadata.a2uiRendererCapabilities`, saying which catalogs it holds.
3. `A2uiGenerator.createProcessor(capabilities)` narrows the catalog to what the renderer supports, and its
   `promptSnippet` tells the model how to write A2UI for it.
4. `parseResponse` checks the model's answer the way the renderer would. A rejected answer sends only its valid parts.
5. The messages travel as an A2A data part with the MIME type `application/a2ui+json`.

What the renderer sends back arrives the same way: `RendererToAgentMessageProcessor` checks it against the schema,
answers what needs no model, and turns actions into the next turn.

## Stored examples

`examples/1.0` holds the surfaces of the no-model mode. The gallery and the playground render them too. Check them
after editing:

```bash
pnpm --filter @a2ui/agent-restaurant-finder validate:examples
```
