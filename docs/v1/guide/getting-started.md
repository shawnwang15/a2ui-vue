---
title: 快速上手
chapter: '01 / 04'
description: 在 Vue 3 中渲染一张订位卡，捕获按钮事件。无需后端或模型。
---

# 快速上手

先点一下 **预订**。你会在「事件」里看到餐厅名和操作名 `book_restaurant`。这张卡片由一条本地 JSON 消息生成，不需要 Agent 或 API Key。

<ClientOnly><ExampleViewer name="getting-started" /></ClientOnly>

## 1. 准备 Vue 项目 {#install}

需要一个 **Vue 3.5+** 项目。本文使用 A2UI **1.0**，在项目根目录安装 `a2ui-vue`。如果只想体验，直接打开[交互示例](/v1/examples/)即可。

<PackageInstall />

渲染内置组件不需要额外安装 Zod。只有新增自己的组件类型时才需要，见[定制组件与主题](/v1/guide/customization#catalog)。

## 2. 替换 App.vue {#first-surface}

在一个空白项目中，用下面的代码替换 `src/App.vue`。已有项目也可以把它作为单独的组件挂载，无需修改入口文件。

```vue [App.vue]
<script setup lang="ts">
import { onUnmounted, shallowRef } from 'vue'
import {
  A2uiSurface, BASIC_CATALOG_ID, createA2uiClient,
  type A2uiOutboundMessage,
} from 'a2ui-vue'

const last = shallowRef<A2uiOutboundMessage>()
const client = createA2uiClient({
  onOutbound(message) { last.value = message },
})

client.processMessages({
  version: '1.0',
  createSurface: {
    surfaceId: 'dinner',
    catalogId: BASIC_CATALOG_ID,
    components: [
      { id: 'root', component: 'Card', child: 'column' },
      { id: 'column', component: 'Column', children: ['name', 'book'] },
      { id: 'name', component: 'Text', text: { '@path': '/name' } },
      {
        id: 'book', component: 'Button', child: 'book_label', variant: 'primary',
        action: { event: {
          name: 'book_restaurant',
          context: { restaurantName: { '@path': '/name' } },
        } },
      },
      { id: 'book_label', component: 'Text', text: '预订' },
    ],
    dataModel: { name: '湖畔小馆' },
  },
})

onUnmounted(() => client.dispose())
</script>

<template>
  <A2uiSurface :client="client" surface-id="dinner" />
  <pre v-if="last">{{ last }}</pre>
</template>
```

启动 Vue 开发服务器。点击「预订」后，卡片下方应该显示 `action.context.restaurantName` 为「湖畔小馆」的消息。这里没有发出网络请求。

## 3. 改一处数据 {#change}

把 `dataModel.name` 改成「海味小馆」，保存后再点一次按钮。现在卡片和事件里都会显示新的餐厅名。

- `createSurface` 创建一块界面。`surfaceId` 和模板里的 `surface-id` 一致，Vue 才知道在哪儿显示它。
- `root` 是组件树的起点。沿着 `child` 和 `children` 可以找到卡片里的文字和按钮。
- 两处 `@path` 都读取 `/name`。一处用来显示，另一处在点击时写入事件。

这个例子手动创建了 client，因此卸载时也要手动释放。多个页面需要共享状态时，可以改用[应用级插件](/v1/api/#plugin)。
