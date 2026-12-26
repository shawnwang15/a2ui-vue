# a2ui-vue

[![A2UI Protocol](https://img.shields.io/badge/A2UI-1.0-646cff.svg)](https://a2ui.org/)
[![docs](https://img.shields.io/badge/文档-在线阅读-brightgreen)](https://shawnwang15.github.io/a2ui-vue/)

> **a2ui-vue** 是 [A2UI（Agent-to-UI）开放协议](https://a2ui.org/) 的社区 **Vue 3 渲染器**，支持官方 **A2UI 1.0**
> 规范，基于官方 `@a2ui/web_core` 构建。Agent 用 JSON 描述界面，a2ui-vue 把它变成 Vue 应用里可以交互的真实组件。

**[📖 文档](https://shawnwang15.github.io/a2ui-vue/)** · **[🌐 English](README.md)**

![组件画廊](packages/vue-renderer/images/gallery.jpeg)![餐厅查找](packages/vue-renderer/images/restaurants.jpeg)

## 一页速览

- 产品定位：A2UI（Agent-to-UI）1.0 协议的 Vue 3 渲染器
- 输入：AI Agent 或后端服务生成的结构化 A2UI JSON 消息
- 输出：丰富的、可交互的 Vue 用户界面
- 协议：消息、数据绑定、校验、catalog 和双向函数调用全部来自官方 `@a2ui/web_core`
- 组件：默认渲染官方 basic catalog；任何 Vue 组件或组件库（Naive UI、Nuxt UI 等）都可以逐个替换
- 技术栈：Vue 3.5+、TypeScript、Composition API、zod

## 导航

- [为什么选择 a2ui-vue？](#为什么选择-a2ui-vue)
- [什么是 A2UI？](#什么是-a2ui)
- [安装](#安装)
- [快速接入](#快速接入)
- [文档地图](#文档地图)
- [Monorepo 结构](#monorepo-结构)
- [常用命令](#常用命令)
- [示例应用](#示例应用)
- [从 0.9 迁移](#从-09-迁移)
- [许可证](#许可证)

---

## 为什么选择 a2ui-vue？

- 协议交给官方核心处理，a2ui-vue 只做一层很薄的渲染适配，能紧跟规范演进
- 官方 18 个基础组件的外观和行为，与官方 Lit、React、Angular 渲染器完全一致
- Vue 组件或整套组件库可以逐个替换官方组件，Agent 不需要任何改动
- 外观属于应用：主题是 `--a2ui-*` CSS 变量，不走协议消息

## 什么是 A2UI？

**A2UI（Agent-to-UI）** 是一个开放协议，定义了 AI Agent 与前端渲染层之间的通信规范。Agent 不拼 HTML/CSS，
而是发送结构化 JSON 消息（“显示一个标题为 X、带列表 Y 的卡片”），渲染器把消息转换成真实的可视组件。

```
AI Agent  ──(A2UI JSON 消息)──►  a2ui-vue 渲染器  ──►  用户界面
AI Agent  ◄──(action、函数调用)──  a2ui-vue 渲染器
```

## 安装

```bash
npm install a2ui-vue@1
```

> **前置要求**：Vue 3.5+。渲染内置组件不需要 Zod。只有新增自己的组件或函数 Schema 时才需要 Zod 3（`npm install zod@^3.25.76`）；项目已在用 Zod 4 时无需降级，在定义组件的文件里写 `import { z } from 'zod/v3'` 即可。

## 快速接入

```ts
// main.ts
import { createApp } from 'vue'
import { createA2ui } from 'a2ui-vue'
import App from './App.vue'

const app = createApp(App)

app.use(
  createA2ui({
    // 渲染器发给 Agent 的所有消息：action、函数调用、错误。
    onOutbound: (message) => console.log(message),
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

用自己的 Vue 组件绘制某个组件：

```ts
import { basicCatalog, ButtonApi, defineVueComponent, extendCatalog } from 'a2ui-vue'
import VueButton from './VueButton.vue'

// catalog id 不变：所有 Button 都由 VueButton 绘制，Agent 无感知。
export const catalog = extendCatalog(basicCatalog, {
  components: [defineVueComponent(ButtonApi, VueButton)],
})
```

## 文档地图

| 主题           | 链接                                                                                |
| -------------- | ----------------------------------------------------------------------------------- |
| 项目简介       | [文档：首页](https://shawnwang15.github.io/a2ui-vue/)                               |
| 快速上手       | [文档：快速上手](https://shawnwang15.github.io/a2ui-vue/v1/guide/getting-started.html) |
| 数据与交互     | [文档：数据与交互](https://shawnwang15.github.io/a2ui-vue/v1/guide/interactions.html) |
| 连接 Agent     | [文档：连接 Agent](https://shawnwang15.github.io/a2ui-vue/v1/guide/connecting-agents.html) |
| 定制组件与主题 | [文档：定制组件与主题](https://shawnwang15.github.io/a2ui-vue/v1/guide/customization.html) |
| 交互示例       | [文档：示例](https://shawnwang15.github.io/a2ui-vue/v1/examples/)                   |
| API            | [文档：API](https://shawnwang15.github.io/a2ui-vue/v1/api/)                         |

## Monorepo 结构

```
a2ui-vue/
├── packages/
│   └── vue-renderer/       # a2ui-vue：渲染器，唯一发布的包
├── playground/             # 开发调试应用：画廊、JSON 编辑、主题、catalog、RPC
├── samples/
│   ├── shared/             # 示例共用的 A2A 传输封装
│   ├── agent/
│   │   └── restaurant_finder/   # 基于 @a2ui/agent 的 A2A Agent，内置 A2UI 1.0 示例
│   └── client/
│       ├── gallery/              # 纯前端画廊，渲染静态 A2UI 1.0 消息
│       └── restaurant/           # Vue shell，可连接任何支持 A2UI 扩展的 Agent
└── docs/                   # VitePress 文档站（中 / 英）
```

## 常用命令

| 命令                       | 说明                                          |
| -------------------------- | --------------------------------------------- |
| `pnpm run build:lib`       | 把 `a2ui-vue` 构建到 `packages/vue-renderer/dist` |
| `pnpm run typecheck`       | 对所有包做类型检查（需要先构建库）            |
| `pnpm run test`            | 运行渲染器测试                                |
| `pnpm run dev:playground`  | 启动 playground，直接运行库源码               |
| `pnpm run dev:gallery`     | 启动画廊示例                                  |
| `pnpm run sync:official-examples` | 刷新官方 Basic Catalog v1.0 画廊示例     |
| `pnpm run dev:restaurant`  | 启动餐厅查找 shell                            |
| `pnpm run dev:agent`       | 启动餐厅查找 Agent                            |
| `pnpm run build:doc`       | 构建 VitePress 文档站                         |

## 示例应用

| 示例             | 说明                                                                     |
| ---------------- | ------------------------------------------------------------------------ |
| **组件画廊**     | 官方 43 个 Basic Catalog v1.0 示例、全部官方组件，外加一个自定义组件。静态消息，不需要 Agent |
| **餐厅查找**     | Agent 和 Vue shell 通过标准 A2A + A2UI 1.0 扩展通信；不配模型也能跑通     |

## 从 0.9 迁移

1.0 是不兼容升级：渲染器只说 A2UI `1.0`，并移除了 0.9 的 API（`provideA2UI`、`DEFAULT_CATALOG`、
`useMessageProcessor`、`A2UITheme`）。请看[迁移指南](https://shawnwang15.github.io/a2ui-vue/v1/guide/migration.html)。
仍需使用 A2UI 0.9 的项目请停留在 `a2ui-vue@0.9.x`。

## 许可证

[MIT](LICENSE)
