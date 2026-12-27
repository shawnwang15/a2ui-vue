---
title: 数据与交互
chapter: '02 / 04'
description: 观察 @path 如何连接表单与数据，以及点击时如何生成 action。
---

# 数据与交互

一张订位卡既有布局，也有会变化的数据。把这两部分放在同一个 **Surface**（界面区域）里，就可以只改数据，不必重发整张卡片。

## 让两处文字保持一致 {#binding}

在输入框里改餐厅名。下方的文字和「数据」里的 `name` 都会更新。打开「消息」，可以看到输入框的 `value` 和文字的 `text` 指向同一个路径。

<ClientOnly><ExampleViewer name="data-lab" /></ClientOnly>

`{ "@path": "/name" }` 表示读取当前 Surface 数据模型根目录下的 `name`。输入框还能写回这个位置。如果是 Agent 要改名，它可以单独发一条消息：

```json
{
  "version": "1.0",
  "updateDataModel": {
    "surfaceId": "data-lab",
    "path": "/name",
    "value": "海味小馆"
  }
}
```

## 让按钮等待有效输入 {#checks}

输入一个名字，再清空它。输入框会提示必填，按钮也会禁用。这是两个组件分别声明了相同的 `@checks`，不是输入框自动控制了按钮。

<ClientOnly><ExampleViewer name="form" /></ClientOnly>

在「消息」中找到 `required`：它检查的是 `/name` 的当前值。`@call` 用来调用组件目录中提供的函数。

## 点击时读取最新值 {#action}

把人数改为 4，再选「露台」。这些操作会更新本地数据。点击「提交预订」后，再查看「事件」里的 `action.context`。

<ClientOnly><ExampleViewer name="action-lab" /></ClientOnly>

下面是按钮的 `action` 节选。声明按钮时写的是路径，点击时收到的是实际的值，例如 `seating: ["patio"]`。

```json
{
  "event": {
    "name": "submit_booking",
    "context": {
      "partySize": { "@path": "/partySize" },
      "seating": { "@path": "/seating" }
    }
  }
}
```

这里只记录操作，不会生成确认页。要显示后续结果，应用需要把事件交给 Agent，再处理它发来的消息。
