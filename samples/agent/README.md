# Agent samples

TypeScript agents that speak standard A2A with the [A2UI 1.0 extension](https://a2ui.org/specification/v1.0-a2ui-extension-specification/),
built on the official [`@a2ui/agent`](https://www.npmjs.com/package/@a2ui/agent) SDK.

| Directory           | Port  | Description                                                            |
| ------------------- | ----- | ---------------------------------------------------------------------- |
| `restaurant_finder/`| 10002 | Restaurant finder with A2UI 1.0 surfaces; answers from a model or from stored examples |

## Quick start

```bash
pnpm install
pnpm dev:agent            # from the workspace root
# agent card: http://localhost:10002/.well-known/agent-card.json
```

Each agent serves `GET /.well-known/agent-card.json` and handles JSON-RPC `message/send` on `POST /`. A2UI messages
travel in data parts with the MIME type `application/a2ui+json`.
