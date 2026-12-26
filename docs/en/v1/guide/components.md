# Components, catalogs and theming

## The basic catalog

By default a2ui-vue renders the official basic catalog: the 18 components of the
[A2UI specification](https://a2ui.org/specification/v1.0-a2ui/), implemented by `@a2ui/web_core` as custom elements.
They look and behave exactly as in the official Lit, React and Angular renderers.

| Group    | Components                                                                  |
| -------- | --------------------------------------------------------------------------- |
| Layout   | `Row`, `Column`, `List`, `Card`, `Tabs`, `Modal`, `Divider`                 |
| Content  | `Text` (Markdown), `Image`, `Icon`, `Video`, `AudioPlayer`                  |
| Input    | `TextField`, `CheckBox`, `ChoicePicker`, `Slider`, `DateTimeInput`, `Button`|

The catalog also provides the functions a binding can call: `formatString`, `formatNumber`, `formatDate`,
`openUrl`, the validators (`required`, `regex`, `length`, ...) and the boolean combinators.

`Icon` needs a Material icon font on the page. Load `material-icons/iconfont/filled.css`, or a Material Icons /
Material Symbols stylesheet, in the application. See [Getting started](/en/v1/guide/getting-started#load-the-icon-font).

## Replace a component with a Vue component

A component of the catalog is an API (a name and a schema) plus an implementation. `defineVueComponent` pairs the
official API with a Vue component, so the agent keeps sending exactly the same messages:

```vue
<!-- VueButton.vue -->
<script setup lang="ts">
import { A2uiChild, ButtonApi, useA2uiComponent } from 'a2ui-vue'

const { bound, weightStyle } = useA2uiComponent(ButtonApi)
</script>

<template>
  <button class="my-button" :style="weightStyle" :disabled="bound.isValid === false" @click="bound.action?.()">
    <A2uiChild :child="bound.child" />
  </button>
</template>
```

```ts
// catalog.ts
import { basicCatalog, ButtonApi, defineVueComponent, extendCatalog } from 'a2ui-vue'
import VueButton from './VueButton.vue'

// Same catalog id: every Button is now a VueButton, and the agent changes nothing.
export const catalog = extendCatalog(basicCatalog, {
  components: [defineVueComponent(ButtonApi, VueButton)],
})
```

```ts
app.use(createA2ui({ catalogs: [catalog], onOutbound }))
```

`useA2uiComponent` binds the component to the node it renders. `bound` holds resolved values, a `setXxx` setter for
each bindable property, ready-to-call actions, child references and the `isValid` / `validationErrors` flags. It never
contains `@path` or `@call`: the component only renders. `<A2uiChild>` renders the children a component refers to.

A Vue component and the official elements nest either way: a Vue `Button` sits inside an official `Row`, and an
official `Text` sits inside a Vue `Card`. The Vue component stays in your application's tree, so `provide`/`inject`,
Pinia, i18n and devtools keep working.

### Accessibility

Every Vue component renders inside an `<a2ui-vue-*>` host element (`display: contents`), whether an official
container or another Vue component holds it. The renderer keeps the node's `@accessibility` on it:

- `live` and `hidden` go on the host as `aria-live`, `aria-hidden` and `inert`.
- `label` and `description` go on the element the component marks with `setAccessibilityTarget`. With no element
  marked, the host labels itself as a `role="group"`, which suits a container but not a control.
- While a check fails, the marked element gets `aria-invalid`, and `aria-describedby` points at the element marked with
  `setValidationErrorsTarget`.

An interactive component should therefore mark its native control, so that an explicit `@accessibility.label`
overrides its visible text, as the A2UI specification requires:

```vue
<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { A2uiChild, ButtonApi, useA2uiComponent } from 'a2ui-vue'

const { bound, setAccessibilityTarget, setValidationErrorsTarget } = useA2uiComponent(ButtonApi)
const button = useTemplateRef<HTMLButtonElement>('button')
const errors = useTemplateRef<HTMLElement>('errors')

watch(button, (element) => setAccessibilityTarget(element ?? null), { flush: 'post' })
watch(errors, (element) => setValidationErrorsTarget(element ?? null), { flush: 'post' })
</script>

<template>
  <button ref="button" :disabled="bound.isValid === false" @click="bound.action?.()">
    <A2uiChild :child="bound.child" />
  </button>
  <p v-if="bound.validationErrors?.length" ref="errors">{{ bound.validationErrors.join(' ') }}</p>
</template>
```

## Three ways to adapt a component library

A catalog id is the schema an agent writes against, not who renders it. That is what makes a UI library a drop-in:

| Way                | How                                                        | Use                                   |
| ------------------ | ---------------------------------------------------------- | -------------------------------------- |
| Replace everything | Implement all 18 APIs under the basic catalog id           | The whole UI takes the library's look  |
| Replace some       | `extendCatalog(basicCatalog, { components: [...] })`       | Only `Button` and `TextField`, say     |
| Add components     | A catalog of your own with new components                  | A `DataTable` the agent opts into      |

A library adapter is therefore just a package of `defineVueComponent` entries: nothing in a2ui-vue knows about a
specific library, and the library never touches the protocol.

Under the basic catalog id you may change the implementation, never the contract. Without a new `catalogId`,
`extendCatalog` checks that every entry replaces an existing one of the same name, and that a component keeps its
schema, `allowedParents` and `allowedChildren`, and a function its schema, `returnType`, `allowedCallers` and
`requiresUserActivation`; otherwise it throws. `defineVueComponent(ButtonApi, ...)` keeps the official schema, so it
passes. Adding a component or function, or changing a schema or who may call a function, needs a new catalog id.

## Add components of your own

A component the basic catalog does not have needs an API of its own and a catalog to live in:

```ts
import { z } from 'zod'
import { createVueCatalog, defineVueComponent, dynamicString } from 'a2ui-vue'

export const StatCardApi = {
  name: 'StatCard',
  schema: z.object({ title: dynamicString(), value: dynamicString() }).strict(),
}

export const statCards = createVueCatalog({
  id: 'https://example.com/a2ui/acme.json',
  components: [defineVueComponent(StatCardApi, VueStatCard)],
})
```

```ts
app.use(createA2ui({ catalogs: [basicCatalog, statCards], onOutbound }))
```

The agent then selects it per component with `@catalogId`. `extendCatalog(basicCatalog, { catalogId, components })`
goes the other way round: a derived catalog that keeps every basic component and adds yours, so an agent can use a
single catalog id for both.

Schemas are zod schemas. Use `dynamicString()`, `dynamicNumber()`, `componentId()` and `childList()` from a2ui-vue for
the properties that may be bound or refer to children; the renderer then resolves them and injects the setters.

## Theming

A2UI 1.0 carries no theme on the wire. The look belongs to the application: a theme becomes `--a2ui-*` custom properties
on every surface, and the components read those.

```ts
app.use(
  createA2ui({
    theme: { primaryColor: '#0ea5e9', mode: 'dark', tokens: { '--a2ui-border-radius': '12px' } },
    onOutbound,
  }),
)
```

| Property       | Role                                                        |
| -------------- | ----------------------------------------------------------- |
| `primaryColor` | Brand color for primary buttons, active tabs, focused inputs |
| `mode`         | `light`, `dark` or `system` (the default)                   |
| `tokens`       | Any other `--a2ui-*` token                                  |

To change the theme while running, call `setTheme` from `useA2ui()`; `useA2uiTheme()` gives the same values as a class
and a style object, for elements you style yourself.

## Server-side rendering

The official components are custom elements that exist in the browser alone. In an SSR application render
`<A2uiSurface>` on the client only: inside `<ClientOnly>` in Nuxt, or after mount elsewhere.
