---
title: 定制组件与主题
chapter: '04 / 04'
description: 用主题改变外观，或在不改 Agent 消息的情况下替换默认按钮和输入框。
---

# 定制组件与主题

如果只想换品牌色，传入主题就够了。如果需要使用产品里的按钮、输入框或组件库，再替换组件实现。两种方式都不需要修改 Agent 发来的消息。

## 只改颜色和圆角 {#theme}

拖动圆角滑块，或切换深浅模式。观察按钮的变化，再看「消息」：里面没有颜色和圆角。A2UI 1.0 把外观留给应用处理。

<ClientOnly><ExampleViewer name="theme" /></ClientOnly>

给快速上手中的 `<A2uiSurface>` 增加 `:theme="theme"`，并在脚本中定义：

```ts
import type { A2uiTheme } from 'a2ui-vue'

const theme: A2uiTheme = {
  primaryColor: '#08745c',
  mode: 'system',
  tokens: { '--a2ui-button-border-radius': '18px' },
}
```

要让整个应用共用主题，可传给 `createA2ui({ theme })`。之后用 `useA2ui().setTheme()` 替换它。

## 换成自己的 Vue 组件 {#override}

输入名字，在「自定义 Vue 组件」与「官方默认组件」间切换，再点击提交。输入值会保留，两种实现发出的操作都叫 `greet`。

<ClientOnly><ExampleViewer name="custom" /></ClientOnly>

**Catalog** 是 Agent 和渲染器约定可用组件、属性和函数的目录。要换掉其中的 `Button`，先创建 `VueButton.vue`。用 `bound.child` 保留按钮内容，`bound.action` 触发原操作，`isValid` 控制禁用状态。

```vue
<script setup lang="ts">
import { A2uiChild, ButtonApi, useA2uiComponent } from 'a2ui-vue'

const { bound } = useA2uiComponent(ButtonApi)
</script>

<template>
  <button type="button" :disabled="bound.isValid === false" @click="bound.action?.()">
    <A2uiChild :child="bound.child" />
  </button>
</template>
```

然后用原来的 `ButtonApi` 注册实现。用下面的代码替换快速上手中的 client 创建部分：

```ts
import {
  basicCatalog, ButtonApi, createA2uiClient,
  defineVueComponent, extendCatalog,
} from 'a2ui-vue'
import VueButton from './VueButton.vue'

const catalog = extendCatalog(basicCatalog, {
  components: [defineVueComponent(ButtonApi, VueButton)],
})
const client = createA2uiClient({
  catalogs: [catalog],
  onOutbound: message => console.log(message),
})
```

如果使用组件库，把原生 `button` 换成库中的按钮，将点击和禁用状态转交给它即可。完整的输入绑定、校验和无障碍目标设置见[自定义组件示例](/v1/examples/?example=custom)的 Vue 标签。

## 需要新的组件类型？ {#catalog}

只换现有组件的实现，可以沿用原 Catalog ID，也不需要安装 Zod。新增 `Badge` 这样的类型，或者修改属性约定，则需要新的 ID。

1. 用 Zod 定义组件 API，再用 `defineVueComponent` 配对 Vue 实现。
2. 用 `createVueCatalog` 建立独立目录，将它和 `basicCatalog` 一起传给 client 的 `catalogs`。
3. 让 Agent 通过组件的 `@catalogId` 选用新目录。也可以用 `extendCatalog` 指定新 `catalogId`，让一个目录同时拥有基础组件和新组件。

### 选择 Zod 版本 {#zod}

A2UI 官方核心 `@a2ui/web_core` 使用 **Zod 3** 的 Schema，所以组件 API 必须用 Zod 3 编写。a2ui-vue 不把 Zod 列为依赖，你的项目里是什么版本都能安装。

- **项目没有 Zod**：安装 Zod 3，然后照常导入。

  ```sh
  pnpm add zod@^3.25.76
  ```

  ```ts
  import { z } from 'zod'
  ```

- **项目已经在用 Zod 4**：不用降级。Zod 4 自带 Zod 3 的子路径，只在定义 A2UI 组件的文件里这样导入，其余代码继续用 `zod`：

  ```ts
  import { z } from 'zod/v3'
  ```

实际可运行的 `Badge` 在仓库的 `samples/client/gallery` 中。构建库后执行 `pnpm dev:gallery` 即可查看。
