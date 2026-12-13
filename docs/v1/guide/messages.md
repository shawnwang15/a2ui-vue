# 消息与 Surface

本页讲 Agent 发来什么，以及 a2ui-vue 如何处理。完整的消息定义请看 [A2UI 1.0 规范](https://a2ui.org/specification/v1.0-a2ui/)。

## Surface

一个 surface 就是一块界面：一棵组件树加上它绑定的数据。Agent 用一条消息创建它，这条消息可以把内容全部带上，之后再逐步更新：

| 消息               | 作用                                                       |
| ------------------ | ---------------------------------------------------------- |
| `createSurface`    | 创建 surface，可以同时带上 `components` 和 `dataModel`     |
| `updateComponents` | 替换已有 surface 的组件树                                  |
| `updateDataModel`  | 设置数据模型的某个路径；`value: null` 表示删除              |
| `deleteSurface`    | 删除 surface                                               |

每个 surface 由一个 `<A2uiSurface :surface-id="...">` 渲染。更新以消息的形式到达，组件会自动跟随。

## 绑定

一个属性要么是字面量，要么是绑定。绑定是只带一个 `@` 键的对象：

```json
{
  "id": "greeting",
  "component": "Text",
  "text": { "@path": "/user/name" }
}
```

| 形式                          | 含义                     |
| ----------------------------- | ------------------------ |
| `"text"`                      | 字面量                   |
| `{ "@path": "/name" }`        | 读取数据模型             |
| `{ "@call": "formatString", "args": { ... } }` | 调用 catalog 中的函数 |

列表会为数据模型列表的每一项重复一个组件。列表指向一个模板，模板内部的路径相对于当前项：

```json
[
  { "id": "todos", "component": "List", "children": { "componentId": "todo_row", "path": "/items" } },
  { "id": "todo_row", "component": "Row", "children": ["todo_index", "todo_label"] },
  { "id": "todo_index", "component": "Text", "text": { "@call": "@index", "args": { "offset": 1 } } },
  { "id": "todo_label", "component": "Text", "text": { "@path": "label" } }
]
```

组件 `id` 必须是 [UAX #31](https://www.unicode.org/reports/tr31/) 标识符，只用字母、数字和下划线。带连字符的 id 会被校验拒绝。

## 校验

输入类组件带有 `@checks`。每条检查指向 catalog 中的一个校验函数；绑定的值一变化，渲染器就会执行它，组件通过 `isValid` 和
`validationErrors` 拿到结果：

```json
{
  "id": "name",
  "component": "TextField",
  "label": "Your name",
  "value": { "@path": "/name" },
  "@checks": [
    { "condition": { "@call": "required", "args": { "value": { "@path": "/name" } } }, "message": "Please tell us your name." }
  ]
}
```

<ClientOnly><LiveDemo name="form" /></ClientOnly>

提交按钮带了同样的检查，所以输入有效之前它一直是禁用的。输入会通过 `setValue` 写回数据模型，提交则发出一个 action。

## Action

`Button` 带有一个 `action`：要么是发给 Agent 的事件，要么是一次函数调用。

```json
{ "event": { "name": "greet", "context": { "name": { "@path": "/name" } } } }
```

用户点击时，渲染器解析 context，并向 `onOutbound` 发出一条 `action` 消息。接下来发生什么由 Agent 决定。

## 函数调用

一次函数调用是两条消息，每个方向各一条：

| 方向             | 请求                   | 回答                        |
| ---------------- | ---------------------- | --------------------------- |
| Agent → 渲染器   | `callRendererFunction` | `rendererFunctionResponse`  |
| 渲染器 → Agent   | `callAgentFunction`    | `agentFunctionResponse`     |

`{ "@call": "fetchPrice" }` 这样的绑定指定一个函数。如果某个 catalog 实现了它，渲染器直接执行；如果只是声明了它，渲染器通过
`onOutbound` 发出 `callAgentFunction`，等 `agentFunctionResponse` 到达后再显示结果。

应用代码也可以直接询问 Agent：

```ts
import { callAgentFunction } from 'a2ui-vue'

const price = await callAgentFunction<number>(client, 'main', {
  '@call': 'fetchPrice',
  catalogId: 'https://example.com/a2ui/catalog.json',
  args: { symbol: 'A2UI' },
})
```

`callAgentFunction` 需要 `onOutbound` 背后有一个在线的 Agent，它会一直等到 Agent 回答。

## 被拒绝的消息

渲染器无法应用的消息会被报告，而不会抛出异常：`processMessages()` 把它作为错误返回，`createA2ui({ onError })` 也会收到。同一批里的其他消息照常应用。更早协议版本的消息一律被拒绝，a2ui-vue
只说 `1.0`。

## API

| 导出                       | 作用                                                            |
| -------------------------- | --------------------------------------------------------------- |
| `createA2ui`               | Vue 插件：每个应用一个 client，以及主题和样式                    |
| `A2uiClient`               | 不依赖 Vue 的渲染器：`processMessages`、`getSurfaces`、capabilities |
| `A2uiSurface`              | 渲染一个 surface                                                |
| `A2uiNode`, `A2uiChild`    | 渲染一个节点，或组件引用的子节点                                 |
| `useA2ui`                  | 当前应用的运行时：`client`、`surfaces`、`theme`                   |
| `useSignal`, `useNodeProps`| 在组件里跟随官方核心的某个值                                     |
