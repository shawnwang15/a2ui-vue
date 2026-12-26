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

Without an `LLM_API_KEY` the agent answers from the official 1.0 templates in `examples/1.0` populated with local
`restaurant_data.json` entries, so the whole round trip works with no model: ask for restaurants, click **Book Now**,
fill in the booking form, and submit the reservation.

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
3. `A2uiGenerator.createProcessor(capabilities)` narrows the catalog to what the renderer supports, and its Direct JSON
   `promptSnippet` embeds the protocol schema, catalog schema, and the four official templates (`single_column_list`,
   `two_column_list`, `booking_form`, `confirmation`).
4. `parseResponse` checks the model's answer the way the renderer would. On failure the agent retries once with the
   validation error; if both attempts fail it returns a plain-text fallback message instead of a broken surface.
5. Validated surfaces keep the fixed `surfaceId`s of the templates (the shell clears the previous screen when an answer creates a new surface), and travel as
   an A2A data part with the MIME type `application/a2ui+json`.

What the renderer sends back arrives the same way: `RendererToAgentMessageProcessor` checks it against the schema and
turns `book_restaurant` / `submit_booking` actions into the prompt queries the template rules expect.

## Stored templates

`examples/1.0` holds the four official 1.0 templates (`single_column_list.json`, `two_column_list.json`,
`booking_form.json`, `confirmation.json`), used both as few-shot templates for the model and as surfaces in no-model
mode. The gallery and the playground render them too. Check them after editing:

```bash
pnpm --filter @a2ui/agent-restaurant-finder validate:examples
```
