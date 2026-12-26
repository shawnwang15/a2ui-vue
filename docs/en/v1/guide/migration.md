---
title: Migrating from 0.9
description: API and protocol mapping from a2ui-vue 0.9 to 1.0. This archive page is outside the beginner path.
---

# Migrating from 0.9

This is an archive note. New readers should start with [Getting started](/en/v1/guide/getting-started).

a2ui-vue 1.0 speaks the [A2UI 1.0](https://a2ui.org/specification/v1.0-a2ui/) protocol only. It is a new renderer
rather than an upgrade of the 0.9 one: the protocol moved to the official `@a2ui/web_core`, and the public API changed
with it. For A2UI 0.9, stay on `a2ui-vue@0.9.x`.

## API

| 0.9                                    | 1.0                                                        |
| -------------------------------------- | ---------------------------------------------------------- |
| `provideA2UI({ app, catalog, theme })` | `app.use(createA2ui({ catalogs, theme, onOutbound }))`      |
| `DEFAULT_CATALOG`                      | `basicCatalog` (the official one, re-exported)              |
| `useMessageProcessor()`                | `useA2ui().client`, or `new A2uiClient()` without Vue       |
| `A2UISurface`                          | `A2uiSurface`                                              |
| `A2UITheme`, `defaultTheme`            | `A2uiTheme`, `defaultA2uiTheme`: colors and `--a2ui-*` tokens |
| `theme.components`, `additionalStyles` | Gone: the official components bring their own styles        |
| `useDynamicComponent`, `useBinder`     | `useA2uiComponent(api)`, `useNodeProps(node)`               |
| A component in the catalog             | `defineVueComponent(api, VueComponent)`                     |

## Protocol

A2UI 1.0 changed the messages an agent sends. Your agent has to change with them.

| Topic            | 0.9                                       | 1.0                                                                  |
| ---------------- | ----------------------------------------- | -------------------------------------------------------------------- |
| Version          | `"v0.9"`                                  | `"1.0"`                                                              |
| MIME type        | `application/json+a2ui`                   | `application/a2ui+json`                                              |
| Dynamic values   | `{ "path": "/x" }`, `{ "call": "f" }`     | `{ "@path": "/x" }`, `{ "@call": "f" }`                              |
| Component fields | `checks`, `accessibility`                 | `@checks`, `@accessibility`, `@catalogId`, `@metadata`               |
| Creating a surface | Three messages                           | One `createSurface` carrying `components` and `dataModel`            |
| Catalogs         | One per renderer                          | Several, mixed per component with `@catalogId`                       |
| Function calls   | One `callFunction`                        | Two RPCs: `callRendererFunction` and `callAgentFunction`             |
| Theme            | `createSurface.theme`                     | Not on the wire; a theme belongs to the application                  |

Several basic components changed as well: `Text.variant` keeps only `caption` and `body`, headings are Markdown;
`TextField` gains `placeholder` and loses `validationRegexp`; `Slider` uses `steps`.

## Steps

1. Install `a2ui-vue@1`. Remove the stylesheet import: the plugin injects the catalog styles. You only need Zod when you add component types of your own; see [Choosing a Zod version](/en/v1/guide/customization#zod).
1. Replace `provideA2UI` with `app.use(createA2ui({ onOutbound }))`, and pass the outbound handler: without it actions
   are dropped.
1. Rename `A2UISurface` to `A2uiSurface` and read the client from `useA2ui()`.
1. Rewrite custom components with `defineVueComponent` and `useA2uiComponent`. The props a component receives are the
   same resolved values the 0.9 binder produced.
1. Move your theme to `{ primaryColor, mode, tokens }`.
1. Update the agent to A2UI 1.0, or take the [`@a2ui/agent`](https://www.npmjs.com/package/@a2ui/agent) SDK the
   restaurant finder sample uses.

The 0.9 sources stay available on the [`0.9` release line](https://github.com/shawnwang15/a2ui-vue/releases).
