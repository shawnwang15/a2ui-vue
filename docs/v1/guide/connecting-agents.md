---
title: 连接 Agent
chapter: '03 / 04'
description: 把本地订位演示接到自己的传输层，或运行仓库中的 A2A 餐厅示例。
---

# 连接 Agent

渲染器不建立网络连接。应用负责把收到的 A2UI 消息交给 `processMessages()`，再把 `onOutbound` 收到的消息传回服务端。

## 先在本地走一遍 {#local}

选一家餐厅，填写预订信息，再提交。这里由浏览器里的函数模拟 Agent，不会实际订位。

<ClientOnly><ExampleViewer name="agent-lab" /></ClientOnly>

在「事件」里能看到两次点击：`book_restaurant` 请求表单，`submit_booking` 提交表单。「消息」里则有模拟 Agent 依次发来的列表、表单和确认页。每次换页前都先用 `deleteSurface` 移除旧界面。

## 运行仓库里的 A2A 示例 {#sample}

在 1.0 仓库根目录执行 `pnpm install` 和 `pnpm build:lib`，然后打开两个终端，各运行一条命令：

```sh
# 终端 1：启动 Agent，保持运行
pnpm dev:agent
```

```sh
# 终端 2：启动 Vue 应用
pnpm dev:restaurant
```

打开 `http://localhost:4001`，尝试输入 `Find a restaurant`。应用通过开发代理访问 10002 端口的 Agent。未设置 `LLM_API_KEY` 时，Agent 使用预设回复，仍然经过真实的 A2A 请求。

## 连接自己的后端 {#transport}

下面是另一种接法，**不是上面的 A2A 服务接口**。假设你的 `POST /agent` 首次只接收 `metadata`，之后还接收 `message`，并返回 A2UI 消息或 HTTP 204。把这里的 `client` 传给[应用插件](/v1/api/#plugin)，按 `surfaces` 渲染，不要再创建第二个 client。

```ts
import { createA2uiClient, type A2uiOutboundMessage } from 'a2ui-vue'

const client = createA2uiClient({
  onOutbound(message) {
    void request(message).catch(console.error)
  },
  onError: ({ error }) => console.warn(error.code, error.message),
})

async function request(message?: A2uiOutboundMessage) {
  const metadata = client.getRendererMetadata()
  const response = await fetch('/agent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, metadata }),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  if (response.status !== 204) client.processMessages(await response.json())
}

void request().catch(console.error)
```

- 在第一次 `await` 前读取 `getRendererMetadata()`，保留点击那一刻的状态。只有声明 `sendDataModel: true` 的 Surface 才会附带数据。多个 Agent 共享 client 时，使用 `{ surfaceIds }` 限定接收方可见的范围。
- 传输失败时保留当前界面，提示重试。`processMessages()` 返回的是被拒绝消息的**错误列表**；同批的有效更新仍可能生效。
- A2A 会把消息封装在 data part 中。详情见 [A2UI 扩展规范](https://a2ui.org/specification/v1.0-a2ui-extension-specification/)。
