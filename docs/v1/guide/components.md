# 组件、Catalog 与主题

## Basic catalog

a2ui-vue 默认渲染官方 basic catalog：[A2UI 规范](https://a2ui.org/specification/v1.0-a2ui/)中的 18 个组件，由 `@a2ui/web_core` 以 custom element
的形式实现。它们的外观和行为与官方 Lit、React、Angular 渲染器完全一致。

| 分组   | 组件                                                                        |
| ------ | --------------------------------------------------------------------------- |
| 布局   | `Row`、`Column`、`List`、`Card`、`Tabs`、`Modal`、`Divider`                 |
| 内容   | `Text`（Markdown）、`Image`、`Icon`、`Video`、`AudioPlayer`                 |
| 输入   | `TextField`、`CheckBox`、`ChoicePicker`、`Slider`、`DateTimeInput`、`Button` |

catalog 还提供绑定可以调用的函数：`formatString`、`formatNumber`、`formatDate`、`openUrl`，校验函数（`required`、`regex`、`length` 等）以及布尔组合函数。

`Icon` 需要页面上有 Material 图标字体。请在应用中加载 `material-icons/iconfont/filled.css`，或 Material Icons / Material Symbols
样式表。详见[快速上手](/v1/guide/getting-started#加载图标字体)。

## 用 Vue 组件替换官方组件

catalog 里的一个组件由两部分组成：API（名称和 schema）和实现。`defineVueComponent` 把官方 API 和一个 Vue 组件配对，Agent 发来的消息不需要任何变化：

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

// catalog id 不变：所有 Button 都由 VueButton 绘制，Agent 无感知。
export const catalog = extendCatalog(basicCatalog, {
  components: [defineVueComponent(ButtonApi, VueButton)],
})
```

```ts
app.use(createA2ui({ catalogs: [catalog], onOutbound }))
```

`useA2uiComponent` 把组件绑定到它渲染的节点上。`bound` 里是解析后的值、每个可绑定属性对应的 `setXxx`、可直接调用的 action、子节点引用，以及 `isValid` /
`validationErrors` 标志。它永远不会出现 `@path` 或 `@call`，组件只负责渲染。`<A2uiChild>` 用来渲染组件引用的子节点。

Vue 组件和官方元素可以互相嵌套：Vue 的 `Button` 可以放进官方的 `Row`，官方的 `Text` 也可以放进 Vue 的 `Card`。Vue 组件始终在你的应用树里，`provide`/`inject`、Pinia、i18n
和 devtools 都照常工作。

### 无障碍

无论外层是官方容器还是另一个 Vue 组件，每个 Vue 组件都渲染在一个 `<a2ui-vue-*>` 宿主元素（`display: contents`）里。渲染器会把节点的 `@accessibility` 应用到这里：

- `live` 和 `hidden` 写在宿主上，对应 `aria-live`、`aria-hidden` 和 `inert`。
- `label` 和 `description` 写在组件用 `setAccessibilityTarget` 标记的元素上。如果组件没有标记，宿主会以 `role="group"` 标注自己，这适合容器，但不适合控件。
- 校验失败时，被标记的元素会得到 `aria-invalid`，`aria-describedby` 指向用 `setValidationErrorsTarget` 标记的元素。

所以交互组件应该标出自己的原生控件，这样显式的 `@accessibility.label` 才能覆盖可见文字，满足 A2UI 规范的要求：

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

## 接入组件库的三种方式

catalog id 表示 Agent 写的 schema，不表示由谁渲染。正因如此，一套 UI 库可以直接替换进来：

| 方式       | 做法                                           | 用途                                 |
| ---------- | ---------------------------------------------- | ------------------------------------ |
| 整套替换   | 用 basic catalog id 实现全部 18 个 API          | 整个界面换成这套库的风格             |
| 局部替换   | `extendCatalog(basicCatalog, { components })`  | 只换 `Button` 和 `TextField` 等      |
| 新增组件   | 放在一个自己的 catalog 里                      | Agent 通过 `@catalogId` 选用，如 `DataTable` |

所以一个组件库适配器其实就是一组 `defineVueComponent` 条目：a2ui-vue 里没有任何针对具体库的代码，组件库也完全不碰协议。

沿用 basic catalog id 时，只能换实现，不能改约定。`extendCatalog` 不带新 `catalogId` 时会检查：每个条目都必须是原 catalog 里已有的同名条目；组件的 schema、`allowedParents`、`allowedChildren` 要保持不变；函数的 schema、`returnType`、`allowedCallers`、`requiresUserActivation` 也要保持不变。任何一项不满足都会直接报错。`defineVueComponent(ButtonApi, ...)` 原样沿用官方 schema，所以能通过检查。新增组件或函数、修改 schema 或调用权限，都需要新的 catalog id。

## 添加自己的组件

basic catalog 没有的组件，需要自己的 API 和一个存放它的 catalog：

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

Agent 在组件上用 `@catalogId` 选用它。`extendCatalog(basicCatalog, { catalogId, components })` 则是反过来的做法：派生出一个保留全部基础组件、再加上你的组件的
catalog，Agent 用一个 catalog id 就能同时使用两者。

Schema 使用 zod。对于可能被绑定、或指向子节点的属性，请使用 a2ui-vue 导出的 `dynamicString()`、`dynamicNumber()`、`componentId()` 和
`childList()`，渲染器会解析它们并注入 setter。

## 主题

A2UI 1.0 的协议里不再有主题。外观属于应用：主题会变成每个 surface 上的 `--a2ui-*` CSS 变量，组件读取这些变量。

```ts
app.use(
  createA2ui({
    theme: { primaryColor: '#0ea5e9', mode: 'dark', tokens: { '--a2ui-border-radius': '12px' } },
    onOutbound,
  }),
)
```

| 属性           | 作用                                       |
| -------------- | ------------------------------------------ |
| `primaryColor` | 品牌色：primary 按钮、选中的 tab、聚焦的输入框 |
| `mode`         | `light`、`dark` 或 `system`（默认）        |
| `tokens`       | 其他任何 `--a2ui-*` token                  |

运行时切换主题，调用 `useA2ui()` 返回的 `setTheme`；`useA2uiTheme()` 会把同样的值给成一个 class 和一个 style 对象，供你自己样式的元素使用。

## 服务端渲染

官方组件是只存在于浏览器中的 custom element。在 SSR 应用里，`<A2uiSurface>` 只能在客户端渲染：在 Nuxt 中放进 `<ClientOnly>`，在其他场景放到挂载之后。
