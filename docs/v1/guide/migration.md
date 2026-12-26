---
title: 从 0.9 迁移
description: a2ui-vue 1.0 与 0.9 的 API 和协议对照。本页是归档说明，不在新手阅读路径中。
---

# 从 0.9 迁移

这是一份归档说明。新用户请从 [快速上手](/v1/guide/getting-started) 开始。

a2ui-vue 1.0 只支持 [A2UI 1.0](https://a2ui.org/specification/v1.0-a2ui/) 协议。它是一个新的渲染器，而不是 0.9 的升级版：协议部分改由官方 `@a2ui/web_core`
承担，公开 API 也随之改变。仍需使用 A2UI 0.9 的项目请停留在 `a2ui-vue@0.9.x`。

## API

| 0.9                                    | 1.0                                                           |
| -------------------------------------- | ------------------------------------------------------------- |
| `provideA2UI({ app, catalog, theme })` | `app.use(createA2ui({ catalogs, theme, onOutbound }))`         |
| `DEFAULT_CATALOG`                      | `basicCatalog`（原样再导出的官方 catalog）                     |
| `useMessageProcessor()`                | `useA2ui().client`；不依赖 Vue 时用 `new A2uiClient()`         |
| `A2UISurface`                          | `A2uiSurface`                                                 |
| `A2UITheme`、`defaultTheme`            | `A2uiTheme`、`defaultA2uiTheme`：颜色和 `--a2ui-*` token       |
| `theme.components`、`additionalStyles` | 已移除：官方组件自带样式                                       |
| `useDynamicComponent`、`useBinder`     | `useA2uiComponent(api)`、`useNodeProps(node)`                  |
| catalog 中的一个组件                   | `defineVueComponent(api, VueComponent)`                        |

## 协议

A2UI 1.0 改变了 Agent 发送的消息，你的 Agent 也必须跟着改。

| 主题          | 0.9                                       | 1.0                                                                   |
| ------------- | ----------------------------------------- | --------------------------------------------------------------------- |
| 版本          | `"v0.9"`                                  | `"1.0"`                                                               |
| MIME 类型     | `application/json+a2ui`                   | `application/a2ui+json`                                               |
| 动态值        | `{ "path": "/x" }`、`{ "call": "f" }`     | `{ "@path": "/x" }`、`{ "@call": "f" }`                               |
| 组件字段      | `checks`、`accessibility`                 | `@checks`、`@accessibility`、`@catalogId`、`@metadata`                |
| 创建 surface  | 三条消息                                  | 一条 `createSurface`，带上 `components` 和 `dataModel`                |
| Catalog       | 每个渲染器一个                            | 可以有多个，组件上用 `@catalogId` 混用                                |
| 函数调用      | 一个 `callFunction`                       | 两个 RPC：`callRendererFunction` 和 `callAgentFunction`               |
| 主题          | `createSurface.theme`                     | 不走协议；主题属于应用                                                |

部分基础组件也有变化：`Text.variant` 只保留 `caption` 和 `body`，标题改用 Markdown；`TextField` 新增 `placeholder`、移除 `validationRegexp`；`Slider` 改用 `steps`。

## 步骤

1. 安装 `a2ui-vue@1`。去掉样式表的导入：插件会注入 catalog 的样式。只有新增自己的组件类型时才需要 Zod，见[选择 Zod 版本](/v1/guide/customization#zod)。
1. 把 `provideA2UI` 换成 `app.use(createA2ui({ onOutbound }))`，并传入出站处理函数：没有它，action 会被丢弃。
1. 把 `A2UISurface` 改名为 `A2uiSurface`，并从 `useA2ui()` 获取 client。
1. 用 `defineVueComponent` 和 `useA2uiComponent` 重写自定义组件。组件拿到的 props 和 0.9 binder 产出的解析结果是同一套。
1. 把主题改成 `{ primaryColor, mode, tokens }`。
1. 把 Agent 升级到 A2UI 1.0，或者直接采用餐厅查找示例使用的 [`@a2ui/agent`](https://www.npmjs.com/package/@a2ui/agent) SDK。

0.9 的源码保留在 [`0.9` 发布线](https://github.com/shawnwang15/a2ui-vue/releases)上。
