# Component gallery

A pure frontend sample: static A2UI 1.0 messages rendered by a2ui-vue, with no agent involved.

## Run

```bash
pnpm install
pnpm build:lib          # the sample consumes the built package
pnpm dev:gallery        # http://localhost:4000
```

## What it shows

- **The official Basic Catalog v1.0 examples.** The gallery lists the 43 JSON examples from `google/A2UI`
  (`catalogs/basic/v1/examples`): 7 scaffolds, then 36 cards and interactive scenes.
- **Every official component.** The "Kitchen sink" example uses all 18 components of the basic catalog, with their
  variants, validation and a list template.
- **A custom component.** `Badge` is not in the basic catalog. It has an API of its own in a second catalog, written
  with `defineVueComponent`, and the agent selects it per component with `@catalogId`.
- **What the renderer sends back.** Interact with an example and watch its actions appear in the log on the right.
- **The messages behind a UI.** "Show messages" displays the A2UI messages that produced the example.
- **Icon glyphs.** The sample loads the Material Icons font, which the official `Icon` component needs.

## Where things live

| Path                                  | Role                                                      |
| ------------------------------------- | --------------------------------------------------------- |
| `samples/client/gallery/src/examples.ts` | The list of examples                                   |
| `samples/client/gallery/src/official-v1/` | Official Basic Catalog v1.0 examples                  |
| `samples/client/gallery/src/kitchen-sink.json` | The example that uses every component             |
| `samples/client/gallery/src/badge.ts` | The custom component and its catalog                      |
| `samples/client/gallery/src/App.vue`  | The page: navigation, the surface, the log                |

Refresh the official files with `pnpm sync:official-examples`. To add a local example, drop a JSON file with A2UI 1.0
messages and list it in `src/examples.ts`.
