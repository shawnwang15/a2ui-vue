# 餐厅查找

一个 Agent 和一个 Vue shell，通过标准 A2A 加 [A2UI 1.0 扩展](https://a2ui.org/specification/v1.0-a2ui-extension-specification/)通信。因为传输是标准的，这个 shell
可以连接任何实现了该扩展的 Agent，包括官方的 Python 餐厅查找 Agent。

## 运行

```bash
pnpm install
pnpm build:lib          # shell 使用构建后的包
pnpm dev:agent          # Agent，http://localhost:10002
pnpm dev:restaurant     # shell，http://localhost:4001
```

不需要模型：没有 `LLM_API_KEY` 时，Agent 用 `examples/1.0` 里保存的 surface 来回答，整个往返离线就能跑通。找餐厅、选一家、订位、提交预订。

要用模型回答，把 `samples/agent/restaurant_finder/.env.example` 复制为 `.env`，指向任意 OpenAI 兼容的接口。

## 线上传输的内容

1. Agent 的 card（`/.well-known/agent-card.json`）声明它支持该扩展，以及它能写哪些 catalog。
1. shell 在每个请求的 `metadata` 里带上 `client.getRendererMetadata()`：`a2uiRendererCapabilities` 让 Agent 知道渲染器持有哪些 catalog；如果某个 surface 是用 `sendDataModel: true` 创建的，还会带上 `a2uiRendererDataModel`，即该 surface 当前的数据模型。
1. Agent 用一个 task 回应 `message/send`，task 的 parts 里包含文本和 A2UI 消息。A2UI 消息放在 MIME 类型为 `application/a2ui+json` 的 data part 中。
1. shell 用 `client.processMessages()` 应用它们，并为每个 surface 渲染一个 `<A2uiSurface>`。
1. 渲染器发出的内容（例如 `restaurant_selected` action），在下一条 `message/send` 里放在 data part 中发回 Agent，并带上该 task 的 `contextId`。

开发时，shell 通过 `/a2a` 调用 Agent，由它的 Vite 开发服务器做代理。设置 `A2A_AGENT_URL` 可以把代理指向另一个 Agent，设置 `VITE_AGENT_URL` 则可以直接调用。

## 各部分在哪里

| 路径                                           | 作用                                                      |
| ---------------------------------------------- | --------------------------------------------------------- |
| `samples/shared`                               | A2A client，以及读写 A2UI part 的辅助函数                  |
| `samples/client/restaurant/src/client.ts`      | 创建带出站处理函数的共享 client，发送用户文本、应用 Agent 的消息、转发 action |
| `samples/client/restaurant/src/App.vue`        | 对话：每次交互一个条目                                    |
| `samples/client/restaurant/src/main.ts`        | 用这个共享 client 安装 `createA2ui`。`onOutbound` 配在 client 上，不在这里 |
| `samples/agent/restaurant_finder/src`          | Agent：A2A 服务、提示词、模型调用、内置示例                |
| `samples/agent/restaurant_finder/examples/1.0` | 无模型模式使用的 surface                                   |
