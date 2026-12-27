## 1.0.0

面向 A2UI 1.0 的 Vue 3 渲染器。本次发布有意与 0.9.x 断代：只读取 A2UI `1.0` 消息。

### 新功能

#### 协议交给官方核心

- 依赖已发布的 `@a2ui/web_core`（`^0.19.0`），仓库内自带的核心拷贝移除。
- `A2uiClient` 与 `createA2uiClient` 封装官方 `MessageProcessor`，并固定为 `1.0`。
- `createA2ui` 是 Vue 插件，负责安装 client、官方 basic catalog 样式、Markdown 渲染器和宿主侧主题。`useA2ui` 返回运行时：`client`、`surfaces`、`theme` 与 `setTheme`。
- `A2uiSurface` 渲染一个 surface，只需 `surfaceId`，surface 从当前应用的运行时里查找。
- `onOutbound` 接收所有渲染器发往 agent 的消息：`action`、`callAgentFunction`、`rendererFunctionResponse` 与 `error`。传输方式交给应用决定。
- `getRendererCapabilities` 在 `1.0` 命名空间下上报 catalog。

#### 默认使用官方 basic catalog

- 18 个基础组件以官方自定义元素渲染，连同各组件 API（`ButtonApi`、`TextApi` 等）和函数原样再导出。

#### 在 catalog 中接入 Vue 组件与组件库

- `defineVueComponent(api, component)` 把组件 API 与 Vue 组件配对。
- `useA2uiComponent(api)` 为组件提供已求值的 props、`@metadata`、`weightStyle`，以及无障碍标签和校验错误的元素标记方法。
- `A2uiChild` 渲染某个 prop 引用的子组件；`A2uiNode` 渲染任意已解析节点。
- 每个 Vue 组件都渲染在一个 `<a2ui-vue-*>` 宿主元素（默认 `display: block`，可通过 `hostDisplay` 切换为 `'flex'` 或 `'contents'`）里，宿主承载它的 `@accessibility`：`aria-live`、`aria-hidden` 和 `inert` 写在宿主上，label 和 description 写在组件标记的元素上。在官方容器里，Vue 通过 Teleport 把组件渲染进容器创建的宿主，内容仍留在应用的 Vue 树中，保留 provide/inject 上下文。
- `extendCatalog` 按名称替换组件或函数，可选使用新的 catalog id。沿用原 id 时，只能重新实现已有条目，且约定（schema、父子约束、函数的返回类型和调用方）必须不变，否则直接报错：catalog id 代表 Agent 与渲染器之间一份固定的约定，新增或修改条目需要新的 catalog id。`createVueCatalog` 从零创建 catalog。

#### 宿主侧主题

- `theme: { primaryColor, mode, tokens }` 转换为每个 surface 上的 `--a2ui-*` CSS 变量。

### 问题修复

- 1.0 消息的更新不再依赖全局版本计数器触发整树重渲染，每个组件只随自身节点的属性变化而更新。

### 破坏性变更

- 移除 `provideA2UI`、`useA2UIConfig`、`useMessageProcessor`、`A2UiRenderer`、`useDynamicComponent`、`useBinder`、`SCHEMA_REGISTRY`、`buildCoreCatalog`、`DEFAULT_CATALOG`、`defaultTheme` 以及 18 个 `A2UI*` Vue 组件。
- 主题退出协议：`createSurface.theme` 不再生效，与 A2UI 1.0 规范一致。
- `A2UISurface` 更名为 `A2uiSurface`，且只接受 `surfaceId`。
- A2UI `v0.8` 与 `v0.9` 消息会被拒绝。

---

## 0.9.5

### 新功能

#### 渲染器本地 `functionCall` 动作

`functionCall` 动作留在渲染器内，调用 catalog 中已注册的函数，不会转发到 `onEvent`。

**变更：**

- `provideA2UI` 新增可选 `functions`。`buildCoreCatalog` 将其追加在 `BASIC_FUNCTIONS` 之后；同名条目会覆盖内置实现。
- 包入口导出 `createFunctionImplementation` 与 `FunctionImplementation`。
- 已废弃的 `sendAction` 遇到 `functionCall` 时改为本地执行，不再压成 client event。

---

## 0.9.4

### Bug 修复

#### Catalog ID 不匹配导致 "Catalog not found" 错误

此前 `provideA2UI` 和 `buildCoreCatalog` 默认使用 `"default"` 作为 `catalogId`，但遵循 A2UI v0.9 规范的 Agent 在 `createSurface` 消息中发送的是 `https://a2ui.org/specification/v0_9/basic_catalog.json`。精确字符串不匹配导致运行时抛出 **"Catalog not found"** 错误，Surface 无法创建。

**变更：**

- 在 `catalog.ts` 中新增 **`BASIC_CATALOG_ID_V0_9`**（`https://a2ui.org/specification/v0_9/basic_catalog.json`）导出常量，与协议规范对齐。
- `buildCoreCatalog` 和 `provideA2UI` 的默认值由 `"default"` 改为 `BASIC_CATALOG_ID_V0_9`。
- `MessageProcessor`（`@a2ui/web_core`）的错误信息增强，在 catalog 不匹配时附带已注册的 catalog ID 列表，方便定位配置问题。

### 组件优化

#### Tabs 组件响应式重构

重构 `A2UITabs`，全面采用 `bound` 响应式绑定模式，替代已弃用的 `resolvePrimitive`：

- Tab 标题现在通过 `computed` 属性从 `bound.value.tabs[i].title` 响应式解析，确保标题变更即时反映。
- 移除内部 `ResolvedTab` 接口中的 `title` 字段，标题改由 `GenericBinder` 绑定层统一管理。
- 组件不再依赖 `resolvePrimitive`，与 `bound` 架构完全兼容。

### 弃用标注

在 `useDynamicComponent` 中为以下计划在 v1.0 移除的 API 添加了显式的 `@deprecated v1.0` 注释：

- **`sendAction`** — 请改用 `bound`
- **`resolveDynamicValue`** — 请改用 `bound`
- **`resolvePrimitive`** — 请改用 `bound`

这些标注会出现在 IDE 工具提示和生成的文档中，帮助开发者在破坏性变更前提前迁移。

### 文档

- README 徽章由 A2UI v0.8.x 更新为 v0.9.x。

---

## 0.9.3

### 核心架构

#### 引入 `GenericBinder` 绑定体系

- 新增 **`useBinder`** composable，作为 Lit 版 `A2uiController` 的 Vue 对应实现，通过 `@a2ui/web_core` 的 `GenericBinder` 将组件属性绑定桥接到 Vue 响应式 `bound` ref。
- 新增 **`SCHEMA_REGISTRY`**，将 v0.9 基础目录中各组件类型映射到真实 Zod schema，供 `GenericBinder` 正确分类 DYNAMIC / ACTION / STRUCTURAL / CHECKABLE 等属性。
- **`useDynamicComponent`** 集成 `useBinder`，新增返回 `bound` 与 `resolveChildren`；原有 `sendAction`、`resolveDynamicValue`、`resolvePrimitive` 等 API 在 v1.0 可能会考虑移除，请提前迁移到 `bound`。

#### 新增公开 API

```ts
export { useBinder } from './rendering/useBinder';
export type { ChildRef, UseBinderResult } from './rendering/useBinder';
export { SCHEMA_REGISTRY } from './rendering/schemas';
```

### A2UI 协议：Action 支持

v0.9 中，组件的 `action` 属性描述用户交互触发后的行为。`GenericBinder` 将其解析为可直接调用的 `() => void` 回调，组件通过 `bound.value.action` 触发。

协议定义两种 action 形态：

| 形态 | JSON 结构 | 行为 |
|------|-----------|------|
| **服务端事件** | `{ "event": { "name": "submit_booking", "context": { ... } } }` | 渲染器将 action 校验后通过 `surface.onAction` 派发；`MessageProcessor` 转发至应用层 `onEvent`，由 Agent / 服务端处理 |
| **客户端函数调用** | `{ "functionCall": { "call": "openUrl", "args": { ... } } }` | 在客户端本地执行 catalog 中注册的函数（如 `openUrl`），不发送到服务端 |

**示例：带 action 的 Button**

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

点击时，`GenericBinder` 会解析 `context` 中的 `DynamicValue`（数据绑定或字面量），生成如下 client-to-server 消息：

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

**vue-renderer 实现要点：**

- `A2UIButton` 通过 `bound.value.action()` 触发 action；校验未通过时按钮禁用，不触发 action。
- `MessageProcessor` 订阅 `surface.onAction`，将 v0.9 surface 派发的 action 转发到渲染器 `dispatch` 管道，示例应用可通过 `onEvent` 接收。
- `useDynamicComponent.sendAction` 已增强对 v0.9 `functionCall.args` 的 `DynamicValue` 解析（该 API 计划在 v1.0 弃用，请改用 `bound`）。

### A2UI 协议：Checks 校验支持

v0.9 中，支持 `Checkable` trait 的组件可声明 `checks` 数组，实现客户端响应式校验。每条规则包含：

- **`condition`**：布尔型 `DynamicValue`，通常为 `FunctionCall`（如 `required`、`regex`、`min_length`），函数返回 `true` 表示通过。
- **`message`**：校验失败时展示的错误文案。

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

`GenericBinder` 将 `checks` 识别为 **CHECKABLE** 属性，订阅每条 `condition` 的数据变化，并向 `bound` 注入：

- **`isValid`**：所有规则均通过时为 `true`
- **`validationErrors`**：失败规则的 `message` 列表

**支持 `checks` 的组件：**

| 组件 | 校验失败时的 UI 行为 |
|------|-------------------|
| **Button** | 按钮禁用（`disabled`），展示 `validationErrors`；校验通过后才可触发 `action` |
| **TextField** | 设置 `aria-invalid`，展示首条错误；与 `validationRegexp` 结果合并 |
| **CheckBox** | 展示校验错误提示 |
| **ChoicePicker** | 展示校验错误提示 |
| **Slider** | 展示校验错误提示 |
| **DateTimeInput** | 展示校验错误提示 |

**示例：带 checks 的 Button（校验未通过时自动禁用）**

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

当 `/partySize` 为空时，按钮自动禁用；填写有效值后恢复可点击并允许触发 action。

### 组件迁移与功能增强

所有基础目录组件已迁移为通过 `bound` 读取绑定值，替代手动 `resolvePrimitive` / `setData` 模式。

| 组件 | 主要变化 |
|------|----------|
| **TextField** | 支持 `obscured`（密码）、`longText`（多行 textarea）；`checks` 与 `validationRegexp` 校验错误展示；通过 `bound.setValue` 写回数据 |
| **ChoicePicker** | 大幅重写：多选、可筛选、chips 展示样式、下拉交互、`checks` 校验状态 |
| **Checkbox** | 迁移至 `bound`；`checks` 校验展示；样式优化 |
| **Button** | 迁移至 `bound`；`checks` 联动禁用与 `action` 触发；样式与交互优化 |
| **Slider** | 迁移至 `bound`；`checks` 校验展示；样式优化 |
| **DateTimeInput** | 迁移至 `bound`；`checks` 校验展示；样式优化 |
| **List** | 新增 `align`、`listStyle`（`ordered` / `unordered` / `none`）；支持 `<ol>` / `<ul>` 语义化渲染 |
| **Tabs** | 样式重构（tablist / tabpanel 语义、选中态样式）；修复 tab 标题改为从 `bound.value.tabs[i].title` 响应式解析 |
| **Modal** | 居中弹窗、毛玻璃 backdrop、入场动画、关闭按钮无障碍与 hover 样式 |
| **Text / Image / Icon / Video / Audio / Divider / Row / Column** | 迁移至 `bound` 绑定模式 |
