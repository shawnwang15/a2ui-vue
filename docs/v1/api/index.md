---
title: API 参考
description: a2ui-vue 的 client、Vue 插件、消息、组件、主题与常见问题。
---

# API 参考

所有 API 都从 `a2ui-vue` 导入。单个界面可以直接创建 client；多处共享状态时，使用 Vue 插件。

## 创建 client {#client}

`createA2uiClient(options?)` 和 `new A2uiClient(options?)` 都会创建独立的 `A2uiClient`。用法见[快速上手](/v1/guide/getting-started#first-surface)。

| 选项 | 用途与默认行为 |
| --- | --- |
| `catalogs` | 默认 `[basicCatalog]`。传入数组会替换默认值。 |
| `validation` | 默认 `relaxed`，允许流式消息的子节点稍后到达。可设为 `strict` 或指定校验规则。 |
| `onOutbound(message)` | 接收操作、函数请求、函数结果和错误。未设置时不转发操作。 |
| `onError(error)` | 接收被拒绝消息及运行时错误。通过 `error.error.code` 查看类型。 |
| `onWarning(warning)` | 非致命问题，例如找不到数据绑定路径。 |

## 应用级插件 {#plugin}

在入口文件用 `createA2ui(options?)` 注册插件。可以传入上述选项，或通过 `createA2ui({ client })` 复用已有实例，**两种方式不能混用**。插件只会自动释放自己创建的 client。

```ts
import { createApp } from 'vue'
import { createA2ui } from 'a2ui-vue'
import App from './App.vue'

createApp(App)
  .use(createA2ui({ onOutbound: message => console.log(message) }))
  .mount('#app')
```

在 `App.vue` 里用 `useA2ui()` 取出共享实例，按 ID 显示每一个 Surface：

```vue
<script setup lang="ts">
import { A2uiSurface, BASIC_CATALOG_ID, useA2ui } from 'a2ui-vue'

const { client, surfaces } = useA2ui()
client.processMessages({
  version: '1.0',
  createSurface: {
    surfaceId: 'welcome', catalogId: BASIC_CATALOG_ID,
    components: [{ id: 'root', component: 'Text', text: '你好，Vue！' }],
  },
})
</script>

<template>
  <A2uiSurface v-for="s in surfaces" :key="s.id" :surface-id="s.id" />
</template>
```

## Vue 组件 {#components}

| API | 使用方式 |
| --- | --- |
| `useA2ui()` | 返回 `client`、响应式 `surfaces` 和 `theme`，以及 `setTheme`。需在已注入的组件中调用。 |
| `A2uiSurface` | 必传 `surface-id`。没有插件时传 `:client`，可传 `:theme` 覆盖应用主题。插槽为 `#empty`、`#loading`、`#error`。 |
| `A2uiChild` | 自定义组件用 `<A2uiChild :child="bound.child" />` 渲染被引用的子节点。 |

## 消息与状态 {#messages}

`client.processMessages(payload)` 接受一条消息、消息数组或 `{ messages: [...] }`，同步返回 `RendererErrorMessage[]`。空数组表示没有被拒绝的消息。

`await client.processMessagesAsync(payload)` 等待本批 `callRendererFunction` 执行完毕，返回 **`RendererFunctionResponseMessage[]`**。错误通过 `onError` 和 `onOutbound` 报告，不在返回数组里。

| 调用 | 结果 |
| --- | --- |
| `client.getSurface(id)` | `SurfaceModel` 或 `undefined` |
| `client.getSurfaces()` | 按 ID 索引的只读 Map |
| `client.deleteSurface(id)` | 移除指定界面 |
| `client.clearSurfaces()` | 移除所有界面，仍可复用 client |
| `client.dispose()` | 结束该实例的生命周期，释放订阅和资源 |

## 主题与组件扩展 {#customization}

`A2uiTheme` 支持 `primaryColor`、`mode`（默认 `system`）和 `tokens`（`--a2ui-*` CSS 变量）。`useA2uiTheme()` 返回 `themeClass` 和 `themeStyle` 两个计算属性。

```ts
const { setTheme } = useA2ui()
setTheme({ mode: 'dark', primaryColor: '#08745c' })
```

| API | 用途 |
| --- | --- |
| `defineVueComponent(api, component)` | 配对组件契约和 Vue 实现 |
| `extendCatalog(base, options)` | 替换已有实现；改变契约时指定新的 `catalogId` |
| `createVueCatalog({ id, components })` | 创建独立目录 |
| `useA2uiComponent(api)` | 读取解析后的 `bound`、布局样式和无障碍目标设置方法 |

[查看按钮替换示例](/v1/guide/customization#override)

## Agent 集成 {#agent}

`client.getRendererMetadata({ surfaceIds })` 返回支持的 Catalog 和可选的数据模型快照。省略参数时包含所有请求同步的界面。[查看传输示例](/v1/guide/connecting-agents#transport)

`callAgentFunction<T>(client, surfaceId, call)` 返回 `Promise<T>`。需要已存在的 Surface、能转发请求的 `onOutbound`，以及能返回对应 `agentFunctionResponse` 的 Agent。

```ts
const price = await callAgentFunction<number>(client, 'dinner', {
  '@call': 'fetchPrice', args: { guests: 2 },
})
```

## 常见问题 {#faq}

### 为什么界面没有显示？

确认消息是 A2UI 1.0，`surface-id` 与 `createSurface.surfaceId` 一致，并且页面在浏览器中渲染了 `<A2uiSurface>`。

### 为什么按钮点击后没有响应？

检查是否传入了 `onOutbound`。没有它，action 会被丢弃。

### 为什么图标显示成英文单词？

官方 `Icon` 需要 Material 图标字体。加载 `material-icons/iconfont/filled.css`。

### 如何在 Nuxt / SSR 项目中使用？

把 `<A2uiSurface>` 放进 `<ClientOnly>`，或等到客户端挂载后再渲染。

### 为什么 A2UI 0.9 消息被拒绝？

a2ui-vue 1.0 只接受 `version: "1.0"`。仍需 0.9 的项目请使用 `a2ui-vue@0.9.x`。迁移对照见 [从 0.9 迁移](/v1/guide/migration)。

### 如何使用自己的组件库？

用 `defineVueComponent` 实现官方 API，再通过 `extendCatalog` 替换。见 [定制组件与主题](/v1/guide/customization)。

### 项目用了 Zod 4，自定义组件的 Schema 报错怎么办？

`@a2ui/web_core` 只认 Zod 3 的 Schema。不必降级，在定义 A2UI 组件的文件里改用 `import { z } from 'zod/v3'`。详见[选择 Zod 版本](/v1/guide/customization#zod)。
