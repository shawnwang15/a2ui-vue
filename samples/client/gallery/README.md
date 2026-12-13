# Component gallery

A pure frontend sample: static A2UI 1.0 messages rendered by `a2ui-vue`, with no agent involved. It shows every
component of the official basic catalog, a component of its own (`Badge`, in a second catalog) and the messages the
restaurant finder agent sends.

## Run

```bash
pnpm install
pnpm build:lib          # the sample consumes the built package
pnpm dev:gallery        # http://localhost:4000
```

Pick an example on the left. Interact with it in the middle; what the renderer sends back appears on the right.
"Show messages" displays the A2UI messages behind the example.

## Where the messages come from

| Group              | Source                                                             |
| ------------------ | ------------------------------------------------------------------ |
| Components         | `src/kitchen-sink.json` and the fixtures in `packages/vue-renderer/test/fixtures` |
| Restaurant finder  | `samples/agent/restaurant_finder/examples/1.0`                     |

To add an example, drop a JSON file with A2UI 1.0 messages and list it in `src/examples.ts`.
