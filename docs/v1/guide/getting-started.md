# 快速上手

a2ui-vue 是 [A2UI 1.0](https://a2ui.org/specification/v1.0-a2ui/) 的 Vue 3 渲染器。Agent 用 JSON 消息描述界面，渲染器把它变成应用里可以交互的真实组件。协议本身由官方的
[`@a2ui/web_core`](https://www.npmjs.com/package/@a2ui/web_core) 处理，a2ui-vue 只负责渲染。

## 安装

```bash
npm install a2ui-vue zod
```

需要 Vue 3.5 及以上。`zod` 是 peer dependency，为自己的组件编写 schema 时需要它。

## 渲染一个 Surface

用插件安装运行时。它为每个应用创建一个 client，注册官方 basic catalog，并注入 catalog 的样式。

```ts
// main.ts
import { createApp } from 'vue'
import { createA2ui } from 'a2ui-vue'
import App from './App.vue'

const app = createApp(App)

app.use(
  createA2ui({
    // 渲染器发给 Agent 的所有消息：action、函数调用、错误。
    onOutbound: (message) => sendToAgent(message),
  }),
)

app.mount('#app')
```

```vue
<!-- App.vue -->
<script setup lang="ts">
import { A2uiSurface, useA2ui } from 'a2ui-vue'

const { client, surfaces } = useA2ui()

// Agent 发来的消息，原样传入。
client.processMessages([
  {
    version: '1.0',
    createSurface: {
      surfaceId: 'main',
      catalogId: 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json',
      components: [{ id: 'root', component: 'Text', text: { '@path': '/title' } }],
      dataModel: { title: '来自 Agent 的问候' },
    },
  },
])
</script>

<template>
  <A2uiSurface v-for="surface in surfaces" :key="surface.id" :surface-id="surface.id" />
</template>
```

<ClientOnly><LiveDemo name="hello" /></ClientOnly>

`surfaces` 按 Agent 创建的顺序列出每一个 surface。`<A2uiSurface>` 渲染其中一个，并自动跟随它的变化，不需要手动刷新。

## 加载图标字体

官方 `Icon` 组件把每个名称画成 Material Icons 连字。a2ui-vue 不打包这份字体：请在应用里自行加载，否则图标会显示成 `check` 这类单词，并压住旁边的文字。

```bash
npm install material-icons
```

```ts
// main.ts
import 'material-icons/iconfont/filled.css'
```

也可以改用 Google Fonts 上的 Material Icons 或 Material Symbols 样式表。playground 和画廊示例已经引入了本地字体。

## 接收 Agent 的消息

`client.processMessages()` 接受一条消息、一个消息数组，或者 `{ "messages": [...] }`。它会立即应用这些消息，并返回被渲染器拒绝的那几条，所以
Agent 发来的任何内容都不会让你的应用抛异常：

```ts
const rejected = client.processMessages(payload)
for (const error of rejected) {
  console.warn(error.error.code, error.error.message)
}
```

消息怎么送到由你决定：HTTP、WebSocket、SSE 或 A2A 都可以，渲染器自身不包含传输层。[餐厅查找示例](/v1/samples/restaurant-finder)演示了 A2A
的用法。

## 把消息发回给 Agent

渲染器发出的一切都会交给传给 `createA2ui` 的 `onOutbound`：用户触发的 action、只有 Agent 能回答的函数调用、Agent 让渲染器执行的函数的结果，以及错误。请通过消息进来的同一通道把它们转发给
Agent。

如果没有 `onOutbound`，渲染器的任何消息都发不出去：action 被丢弃，渲染器没有实现的函数会在本地失败，Agent 通过
`callRendererFunction` 让渲染器执行的函数，结果也送不回去（这种情况下渲染器会在控制台警告一次）。

## 告诉 Agent 你支持什么

Agent 是按你持有的 catalog 来写的。`client.getRendererCapabilities()` 会按协议版本列出它们：

```ts
// { '1.0': { supportedCatalogIds: ['https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json'] } }
const capabilities = client.getRendererCapabilities()
```

随请求一起发送。在 A2A 上，它作为每条消息上的 `metadata.a2uiRendererCapabilities` 传输，详见
[A2UI 扩展规范](https://a2ui.org/specification/v1.0-a2ui-extension-specification/)。

## 把数据模型同步给 Agent

Agent 用 `createSurface` 的 `sendDataModel: true` 要求渲染器回传这个 surface 的数据模型。此后渲染器发给它的每条消息，包括 action、函数调用的结果、错误和用户输入的文本，都要带上
`a2uiRendererDataModel`。用 `client.getRendererMetadata()` 一次拿到两项 metadata：

```ts
// { a2uiRendererCapabilities: {...}, a2uiRendererDataModel?: { version: '1.0', surfaces: { form: {...} } } }
const metadata = client.getRendererMetadata()
```

- 没有 surface 开启 `sendDataModel` 时，结果里只有 `a2uiRendererCapabilities`。
- 返回的是快照。在 `onOutbound` 里请在第一个 `await` 之前调用它，Agent 会把它当作消息发出那一刻的状态。
- 数据模型只能发给创建该 surface 的 Agent。多个 Agent 共用一个 client 时，传入接收方的 surface：`client.getRendererMetadata({ surfaceIds })`。

## 接下来

- [消息与 Surface](/v1/guide/messages)：Agent 能发什么，渲染器会怎么处理
- [组件、Catalog 与主题](/v1/guide/components)：如何用自己的组件替换官方组件
- [餐厅查找示例](/v1/samples/restaurant-finder)：基于 A2A 的 Agent 与 Vue shell
