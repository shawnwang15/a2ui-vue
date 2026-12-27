## 1.0.0

The Vue 3 renderer for A2UI 1.0. This release is a break with 0.9.x on purpose: it reads A2UI `1.0` messages only.

### Features

#### Protocol handled by the official core

- Depends on the published `@a2ui/web_core` (`^0.19.0`). The copy of the core that lived in this repository is gone.
- `A2uiClient` and `createA2uiClient` wrap the official `MessageProcessor` and pin it to `1.0`.
- `createA2ui` is the Vue plugin. It installs the client, the official basic catalog styles, the Markdown renderer and
  the host-side theme. `useA2ui` returns the runtime: `client`, `surfaces`, `theme` and `setTheme`.
- `A2uiSurface` renders a surface. It takes `surfaceId` and finds the surface in the current application.
- `onOutbound` receives every renderer-to-agent message: `action`, `callAgentFunction`,
  `rendererFunctionResponse` and `error`. Transport is left to the application.
- `getRendererCapabilities` reports the catalogs under the `1.0` namespace.

#### Official basic catalog by default

- The 18 basic components render as the official custom elements. They are re-exported unchanged, with their APIs
  (`ButtonApi`, `TextApi`, ...) and functions.

#### Vue components and component libraries in a catalog

- `defineVueComponent(api, component)` pairs a component API with a Vue component.
- `useA2uiComponent(api)` gives that component its resolved props, `@metadata`, a `weightStyle`, and the two element
  markers for accessibility and validation errors.
- `A2uiChild` renders the child a prop refers to; `A2uiNode` renders any resolved node.
- Every Vue component renders inside an `<a2ui-vue-*>` host element (`display: block` by default; `hostDisplay`
  also accepts `'flex'` and `'contents'`) that carries its `@accessibility`: `aria-live`, `aria-hidden` and `inert` on
  the host, the label and description on the element the component marks. In an official container Vue teleports the
  component into the host the container created, so the content stays in the application's Vue tree with its provided
  context.
- `extendCatalog` replaces components or functions by name, optionally under a new catalog id. Under the base id it
  only re-implements existing entries with an unchanged contract (schema, placement rules, function return type and
  callers) and throws otherwise, since a catalog id names one fixed contract between agent and renderer; adding or
  changing entries needs a new catalog id. `createVueCatalog` builds a catalog from scratch.

#### Host-side theme

- `theme: { primaryColor, mode, tokens }` becomes `--a2ui-*` custom properties on each surface.

### Bug Fixes

- A 1.0 message no longer depends on a global version counter to re-render: each component updates from its own
  node's properties.

### Breaking Changes

- Removed `provideA2UI`, `useA2UIConfig`, `useMessageProcessor`, `A2UiRenderer`, `useDynamicComponent`,
  `useBinder`, `SCHEMA_REGISTRY`, `buildCoreCatalog`, `DEFAULT_CATALOG`, `defaultTheme` and the 18 `A2UI*` Vue
  components.
- Removed the theme from the protocol: `createSurface.theme` has no effect, as A2UI 1.0 specifies.
- `A2UISurface` is now `A2uiSurface` and takes `surfaceId` only.
- A2UI `v0.8` and `v0.9` messages are rejected.

---

## 0.9.5

### Features

#### Renderer-local `functionCall` actions

`functionCall` actions stay on the renderer and invoke a catalog-registered function. They are not forwarded to `onEvent`.

**Changes:**

- `provideA2UI` accepts an optional `functions` list. `buildCoreCatalog` appends those implementations after `BASIC_FUNCTIONS`; a later entry with the same name overwrites the built-in one.
- Exported `createFunctionImplementation` and `FunctionImplementation` from the package entry.
- Deprecated `sendAction` now executes `functionCall` locally instead of flattening it into a client event.

---

## 0.9.4

### Bug Fixes

#### Catalog ID Mismatch Causing "Catalog not found" Error

Previously, `provideA2UI` and `buildCoreCatalog` used `"default"` as the default `catalogId`, but agents following the A2UI v0.9 specification send `https://a2ui.org/specification/v0_9/basic_catalog.json` in `createSurface` messages. The exact string mismatch caused a **"Catalog not found"** error at runtime, preventing surfaces from being created.

**Changes:**

- Added **`BASIC_CATALOG_ID_V0_9`** (`https://a2ui.org/specification/v0_9/basic_catalog.json`) as an exported constant in `catalog.ts`, aligned with the protocol specification.
- `buildCoreCatalog` and `provideA2UI` now default to `BASIC_CATALOG_ID_V0_9` instead of `"default"`.
- `MessageProcessor` (in `@a2ui/web_core`) error messages now include the list of registered catalog IDs on mismatch, making configuration issues easier to diagnose.


### Component Improvements

#### Tabs Component Reactive Refactor

Refactored `A2UITabs` to fully adopt the `bound` reactive binding pattern, replacing the deprecated `resolvePrimitive`:

- Tab titles are now resolved reactively via a `computed` property reading `bound.value.tabs[i].title`, ensuring title changes are reflected immediately.
- Removed the `title` field from the internal `ResolvedTab` interface; titles now flow through the `GenericBinder` binding layer.
- The component no longer uses `resolvePrimitive` and is fully compatible with the `bound`-based architecture.

### Deprecation Annotations

Added explicit `@deprecated v1.0` annotations in `useDynamicComponent` for the following APIs planned for removal in v1.0:

- **`sendAction`** — use `bound` instead
- **`resolveDynamicValue`** — use `bound` instead
- **`resolvePrimitive`** — use `bound` instead

These annotations appear in IDE tooltips and generated documentation to help developers migrate ahead of the breaking change.

### Documentation

- Updated README badge from A2UI v0.8.x to v0.9.x.

---

## 0.9.3

### Core Architecture

#### Introducing the `GenericBinder` Binding System

- Added **`useBinder`** composable as the Vue counterpart to Lit's `A2uiController`, bridging component property bindings to Vue reactive `bound` refs via `GenericBinder` from `@a2ui/web_core`.
- Added **`SCHEMA_REGISTRY`**, mapping each component type in the v0.9 base catalog to its real Zod schema so `GenericBinder` can correctly classify properties as DYNAMIC / ACTION / STRUCTURAL / CHECKABLE, etc.
- **`useDynamicComponent`** now integrates `useBinder` and returns `bound` and `resolveChildren`; existing APIs such as `sendAction`, `resolveDynamicValue`, and `resolvePrimitive` may be removed in v1.0—migrate to `bound` ahead of time.

#### New Public APIs

```ts
export { useBinder } from './rendering/useBinder';
export type { ChildRef, UseBinderResult } from './rendering/useBinder';
export { SCHEMA_REGISTRY } from './rendering/schemas';
```

### A2UI Protocol: Action Support

In v0.9, a component's `action` property describes behavior triggered by user interaction. `GenericBinder` resolves it into a callable `() => void` callback; components invoke it via `bound.value.action`.

The protocol defines two action forms:

| Form | JSON Structure | Behavior |
|------|--------------|----------|
| **Server event** | `{ "event": { "name": "submit_booking", "context": { ... } } }` | The renderer validates the action and dispatches it via `surface.onAction`; `MessageProcessor` forwards it to the application-layer `onEvent`, handled by the Agent / server |
| **Client function call** | `{ "functionCall": { "call": "openUrl", "args": { ... } } }` | Executes a catalog-registered function locally on the client (e.g. `openUrl`) without sending to the server |

**Example: Button with action**

```json
{
  "id": "submit-button",
  "component": "Button",
  "child": "submit-text",
  "action": {
    "event": {
      "name": "submit_booking",
      "context": {
        "partySize": { "path": "/partySize" }
      }
    }
  }
}
```

On click, `GenericBinder` resolves `DynamicValue` entries in `context` (data bindings or literals) and produces a client-to-server message like:

```json
{
  "version": "v0.9",
  "action": {
    "name": "submit_booking",
    "surfaceId": "booking-surface",
    "sourceComponentId": "submit-button",
    "timestamp": "2026-02-25T10:40:00Z",
    "context": { "partySize": 4 }
  }
}
```

**vue-renderer implementation notes:**

- `A2UIButton` triggers actions via `bound.value.action()`; the button is disabled when validation fails and does not fire the action.
- `MessageProcessor` subscribes to `surface.onAction` and forwards v0.9 surface-dispatched actions into the renderer `dispatch` pipeline; sample apps can receive them via `onEvent`.
- `useDynamicComponent.sendAction` now resolves `DynamicValue` in v0.9 `functionCall.args` (this API is planned for deprecation in v1.0—use `bound` instead).

### A2UI Protocol: Checks Validation Support

In v0.9, components supporting the `Checkable` trait can declare a `checks` array for client-side reactive validation. Each rule includes:

- **`condition`**: A boolean `DynamicValue`, typically a `FunctionCall` (e.g. `required`, `regex`, `min_length`); the function returns `true` when validation passes.
- **`message`**: Error text shown when validation fails.

```json
{
  "checks": [
    {
      "condition": {
        "call": "required",
        "args": { "value": { "path": "/formData/zip" } }
      },
      "message": "Zip code is required"
    },
    {
      "condition": {
        "call": "regex",
        "args": {
          "value": { "path": "/formData/zip" },
          "pattern": "^[0-9]{5}$"
        }
      },
      "message": "Must be a 5-digit zip code"
    }
  ]
}
```

`GenericBinder` recognizes `checks` as a **CHECKABLE** property, subscribes to data changes for each `condition`, and injects into `bound`:

- **`isValid`**: `true` when all rules pass
- **`validationErrors`**: A list of `message` values from failed rules

**Components supporting `checks`:**

| Component | UI behavior on validation failure |
|-----------|-----------------------------------|
| **Button** | Button disabled; shows `validationErrors`; `action` only fires after validation passes |
| **TextField** | Sets `aria-invalid`, shows the first error; merged with `validationRegexp` results |
| **CheckBox** | Shows validation error message |
| **ChoicePicker** | Shows validation error message |
| **Slider** | Shows validation error message |
| **DateTimeInput** | Shows validation error message |

**Example: Button with checks (auto-disabled when validation fails)**

```json
{
  "id": "submit-button",
  "component": "Button",
  "child": "submit-text",
  "checks": [
    {
      "condition": {
        "call": "required",
        "args": { "value": { "path": "/partySize" } }
      },
      "message": "Party size is required"
    }
  ],
  "action": { "event": { "name": "submit_booking" } }
}
```

When `/partySize` is empty, the button is automatically disabled; after a valid value is entered, it becomes clickable and can trigger the action.

### Component Migration & Enhancements

All base-catalog components now read bound values via `bound`, replacing the manual `resolvePrimitive` / `setData` pattern.

| Component | Key changes |
|-----------|-------------|
| **TextField** | Supports `obscured` (password) and `longText` (multiline textarea); `checks` and `validationRegexp` error display; writes data back via `bound.setValue` |
| **ChoicePicker** | Major rewrite: multi-select, filterable, chips display, dropdown interaction, `checks` validation state |
| **Checkbox** | Migrated to `bound`; `checks` validation display; style improvements |
| **Button** | Migrated to `bound`; `checks`-linked disable and `action` triggering; style and interaction improvements |
| **Slider** | Migrated to `bound`; `checks` validation display; style improvements |
| **DateTimeInput** | Migrated to `bound`; `checks` validation display; style improvements |
| **List** | Added `align` and `listStyle` (`ordered` / `unordered` / `none`); semantic rendering with `<ol>` / `<ul>` |
| **Tabs** | Style refactor (tablist / tabpanel semantics, selected-state styling); fixed tab titles to resolve reactively from `bound.value.tabs[i].title` |
| **Modal** | Centered dialog, frosted-glass backdrop, enter animation, accessible close button with hover styles |
| **Text / Image / Icon / Video / Audio / Divider / Row / Column** | Migrated to `bound` binding pattern |
