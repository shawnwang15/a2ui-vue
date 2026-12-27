# Restaurant finder shell

A Vue 3 client for the restaurant finder agent. It speaks standard A2A (`message/send`) with the
[A2UI 1.0 extension](https://a2ui.org/specification/v1.0-a2ui-extension-specification/): the agent's UI arrives as data
parts with the MIME type `application/a2ui+json`, and the renderer's actions travel back the same way.

Because the transport is the standard one, the same shell works with any agent that implements the extension, including
the official Python restaurant finder.

## Run

```bash
pnpm install
pnpm build:lib              # the shell consumes the built package
pnpm dev:agent              # the TypeScript agent on http://localhost:10002
pnpm dev:restaurant         # the shell on http://localhost:4001
```

Without an `LLM_API_KEY` the agent answers from its stored examples, so the round trip works with no model at all. With
a key it answers from a model; see `samples/agent/restaurant_finder/README.md`.

## Point the shell at another agent

In development the shell calls the agent under `/a2a`, which the Vite dev server proxies:

```bash
A2A_AGENT_URL=http://localhost:10002 pnpm dev:restaurant   # default
```

To call an agent directly instead of through the proxy, set `VITE_AGENT_URL` to its absolute URL. The agent then has to
allow the shell's origin.

## How it fits together

| File            | Role                                                                                                              |
| --------------- | ----------------------------------------------------------------------------------------------------------------- |
| `src/client.ts` | Creates the shared client with the outbound handler, sends the user's text, applies the agent's A2UI messages, and forwards actions |
| `src/App.vue`   | The screen: shows the latest answer only, hides it behind a loading hint while the agent works, and reports errors              |
| `src/theme.ts`  | Official Restaurant Finder `--a2ui-*` theme tokens and background gradient                                        |
| `src/main.ts`   | Installs Markdown rendering and `createA2ui` with the shared client and restaurant theme                          |

`samples/shared` holds the transport: the A2A client, and the helpers that read and write A2UI data parts.
