# Component gallery

A pure frontend sample: static A2UI 1.0 messages rendered by `a2ui-vue`, with no agent involved. It shows the 43
official Basic Catalog v1.0 examples, every component of the official basic catalog, a component of its own (`Badge`,
in a second catalog) and the messages the restaurant finder agent sends.

## Run

```bash
pnpm install
pnpm build:lib          # the sample consumes the built package
pnpm dev:gallery        # http://localhost:4000
```

Pick an example on the left. Interact with it in the middle; what the renderer sends back appears on the right.
"Show messages" displays the A2UI messages behind the example. The sample loads the Material Icons font so `Icon`
renders as a glyph rather than as its ligature name.

## Where the messages come from

| Group                   | Source                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------- |
| Official Scaffolds      | `src/official-v1/scaffold-*.json`, copied from `google/A2UI`                        |
| Official Gallery v1.0   | the other files in `src/official-v1/`                                               |
| Components              | `src/kitchen-sink.json` and the fixtures in `packages/vue-renderer/test/fixtures`   |
| Restaurant finder       | `samples/agent/restaurant_finder/examples/1.0`                                      |

Refresh the official files with `pnpm sync:official-examples`. To add a local example, drop a JSON file with A2UI 1.0
messages and list it in `src/examples.ts`.
