# Messages and surfaces

This page covers what an agent sends and what a2ui-vue does with it. For the full message reference see the
[A2UI 1.0 specification](https://a2ui.org/specification/v1.0-a2ui/).

## Surfaces

A surface is one piece of UI: a component tree plus the data it binds to. The agent creates it with a single message
that may carry everything, then updates it:

| Message              | Effect                                                          |
| -------------------- | --------------------------------------------------------------- |
| `createSurface`      | Creates a surface, optionally with its `components` and `dataModel` |
| `updateComponents`   | Replaces the component tree of an existing surface              |
| `updateDataModel`    | Sets a path of the data model; `value: null` deletes it         |
| `deleteSurface`      | Removes the surface                                             |

Every surface is rendered by one `<A2uiSurface :surface-id="...">`. Updates arrive as messages; the components follow
them on their own.

## Bindings

A property is either a literal or a binding. A binding is an object with one `@` key:

```json
{
  "id": "greeting",
  "component": "Text",
  "text": { "@path": "/user/name" }
}
```

| Form                          | Means                                             |
| ----------------------------- | ------------------------------------------------- |
| `"text"`                      | A literal                                         |
| `{ "@path": "/name" }`        | Read the data model                               |
| `{ "@call": "formatString", "args": { ... } }` | Call a catalog function              |

A list repeats a component for each item of a data model list. The list names a template, and inside the template the
paths are relative to the item:

```json
[
  { "id": "todos", "component": "List", "children": { "componentId": "todo_row", "path": "/items" } },
  { "id": "todo_row", "component": "Row", "children": ["todo_index", "todo_label"] },
  { "id": "todo_index", "component": "Text", "text": { "@call": "@index", "args": { "offset": 1 } } },
  { "id": "todo_label", "component": "Text", "text": { "@path": "label" } }
]
```

A component `id` must be a [UAX #31](https://www.unicode.org/reports/tr31/) identifier: letters, digits and underscores. An id that contains a hyphen is rejected.

## Validation

An input component carries `@checks`. Each check names a validation function from the catalog; the renderer runs it
whenever the bound value changes, and the component shows the result as `isValid` and `validationErrors`:

```json
{
  "id": "name",
  "component": "TextField",
  "label": "Your name",
  "value": { "@path": "/name" },
  "@checks": [
    { "condition": { "@call": "required", "args": { "value": { "@path": "/name" } } }, "message": "Please tell us your name." }
  ]
}
```

<ClientOnly><LiveDemo name="form" /></ClientOnly>

The submit button carries the same check, so it stays disabled until the field is valid. Typing writes through
`setValue` to the data model; submitting sends an action.

## Actions

A `Button` has an `action`: either an event for the agent or a function call.

```json
{ "event": { "name": "greet", "context": { "name": { "@path": "/name" } } } }
```

When the user clicks, the renderer resolves the context and emits an `action` message to `onOutbound`. The agent
decides what happens next.

## Function calls

A function call is two messages, one in each direction:

| Direction        | Request                   | Answer                      |
| ---------------- | ------------------------- | --------------------------- |
| Agent → renderer  | `callRendererFunction`    | `rendererFunctionResponse`  |
| Renderer → agent  | `callAgentFunction`       | `agentFunctionResponse`     |

A binding such as `{ "@call": "fetchPrice" }` names a function. If a catalog implements it, the renderer runs it. If
it only declares it, the renderer sends `callAgentFunction` through `onOutbound` and shows the value once the
`agentFunctionResponse` arrives.

Application code can ask the agent directly:

```ts
import { callAgentFunction } from 'a2ui-vue'

const price = await callAgentFunction<number>(client, 'main', {
  '@call': 'fetchPrice',
  catalogId: 'https://example.com/a2ui/catalog.json',
  args: { symbol: 'A2UI' },
})
```

`callAgentFunction` needs a live agent behind `onOutbound`; it waits for the agent's response.

## Rejected messages

A message the renderer cannot apply is reported, never thrown: `processMessages()` returns it as an error, and
`createA2ui({ onError })` receives it too. The rest of the payload still applies. Messages of an earlier protocol
version are always rejected; a2ui-vue speaks `1.0` only.

## API

| Export            | Role                                                                  |
| ----------------- | --------------------------------------------------------------------- |
| `createA2ui`      | Vue plugin: one client per application, plus the theme and the styles   |
| `A2uiClient`      | The renderer without Vue: `processMessages`, `getSurfaces`, capabilities |
| `A2uiSurface`     | Renders one surface                                                    |
| `A2uiNode`, `A2uiChild` | Renders a node, or the children a component refers to            |
| `useA2ui`         | The current application's runtime: `client`, `surfaces`, `theme`       |
| `useSignal`, `useNodeProps` | Follow a value of the official core from a component       |
