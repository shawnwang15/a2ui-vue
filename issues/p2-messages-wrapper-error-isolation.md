# Issue P-2: `{ messages: [...] }` 包装载荷在 `processMessages` 中丧失逐条消息错误隔离

- **状态**：待决策（暂未修改代码）
- **优先级**：P1（边界一致性缺陷）
- **来源**：A2UI 1.0 协议符合性审查（P-2）
- **涉及文件**：
  - `packages/vue-renderer/src/core/client.ts`（`A2uiInboundPayload`、`A2uiClient.processMessages`、`v1OnlyAdapters.resolveFromPayload`、`carriesRendererFunctionCall`）
  - 上游依赖：`@a2ui/web_core@0.18.0` `MessageProcessor.processMessagesWithErrors`（`src/processing/message-processor.js`）
  - 相关文档：`docs/v1/guide/getting-started.md`、`docs/v1/guide/messages.md`

---

## 问题描述

`A2uiClient.processMessages()` 的类型 `A2uiInboundPayload` 与使用文档同时接受三种入参形式，并承诺单条被拒绝的消息不会阻断同批内其他合法消息：

1. 单条消息：`AgentToRendererMessage`
2. 消息数组：`readonly AgentToRendererMessage[]`
3. 包装对象：`{ readonly messages: readonly AgentToRendererMessage[] }`（常见于要求根节点为 JSON Object 的 LLM Structured Output 场景）

然而，底层调用的 `@a2ui/web_core` `MessageProcessor.processMessagesWithErrors(messages, context)` 仅在最外层判断 `Array.isArray(messages)` 来拆分为逐条 `try/catch`：

```js
// @a2ui/web_core/src/processing/message-processor.js
const items = Array.isArray(messages) ? messages : [messages];
```

当传入 `{ messages: [m1, m2, m3] }` 时，`items` 长度为 `1`，`prepareOperations` 会在单个 `try` 块内解包全部消息，导致其容错行为与数组 `[m1, m2, m3]` 不一致：

1. **预处理 / Schema 校验报错**：若 `m2` 存在格式、版本、路径或 Schema 错误，整个 `prepareOperations` 抛错中止，导致**前面的 `m1` 与后面的 `m3` 均不会生效**（表现为界面白屏），而数组 `[m1, m2, m3]` 下 `m1` 与 `m3` 仍可正常渲染。
2. **执行期状态报错**：若 `m2` 触发 `INTEGRITY_ERROR`（如重复 `createSurface`、更新不存在的 `surfaceId`、组件 ID 重复），`m1` 生效、`m2` 报错跳出循环后，**排在后面的 `m3` 会被静默跳过**，导致界面缺失后续数据或组件更新。
3. **多错误漏报**：若批次内同时存在 `bad2` 和 `bad3`，遇到 `bad2` 即中止，只返回一个 `RendererErrorMessage`，影响 Agent 基于完整错误反馈进行单轮 Self-Correction。
4. **辅助路径缺口**：`v1OnlyAdapters.resolveFromPayload(payload)` 未解包 `{ messages }`；`carriesRendererFunctionCall(payload)` 未递归遍历嵌套数组或嵌套 `{ messages }` 包装。

---

## 影响范围评估

- **不受影响**：标准 A2A DataPart 数组载荷（如 `samples/shared/src/a2ui.ts`）、SSE/JSONL 逐条流式消息、以及批次内全部消息均合法的 `{ messages: [...] }`。
- **受影响**：直接把大模型输出的 `{ messages: [...] }` 喂给 `client.processMessages()`，且批次中混有非法/幻觉消息的场景。

---

## 可选处理方案

### 方案 A：在 `a2ui-vue` 的 `A2uiClient` 中兼容解包（客户端兜底）
- 在 `A2uiClient.processMessages` 中检测到 `{ messages: [...] }` 包装时：
  1. 先调用 `@a2ui/web_core` 导出的 `validateRecursionAndPaths` 校验包装层级深度与兄弟字段（保留 `@a2ui/web_core` 0.17+ 对包装层深度和 `path` 语法的安全防护）；
  2. 校验通过后将 `payload.messages` 展开为数组交给 `processMessagesWithErrors`，使其与 `[m1, m2, m3]` 具备完全一致的逐条隔离与多错误收集行为；
  3. 同步增强 `v1OnlyAdapters.resolveFromPayload` 与 `carriesRendererFunctionCall` 对嵌套包装的处理。
- **优点**：立即兑现文档承诺，无需等待上游发版。
- **缺点**：需维护一小段包装深度计数与兄弟键校验逻辑，需与 `@a2ui/web_core` 后续版本保持语义同步。

### 方案 B：向上游 `@a2ui/web_core` 提 Issue / PR 修复 `processMessagesWithErrors`
- 推动官方 `MessageProcessor.processMessagesWithErrors` 在外层循环前统一解包 `{ messages: [...] }`（同时保留 `validateWrapperSiblingKeys` 与 `MAX_GLOBAL_DEPTH` 计数）。
- **优点**：从根源解决，避免在 Vue 渲染器侧复制 `web_core` 的包装解包与深度计算逻辑。
- **缺点**：修复周期依赖上游发版，升级前 `{ messages }` 仍为整批中止。

### 方案 C：仅更新文档说明，不改运行时逻辑
- 在 `docs/v1/guide/getting-started.md` 与 `docs/v1/guide/messages.md` 中明确标注：`[m1, m2, ...]` 支持逐条错误隔离，`{ messages: [...] }` 遵循 `@a2ui/web_core` 的整批校验行为；建议调用方需要逐条容错时传入 `payload.messages`。
- **优点**：零额外代码维护成本，完全透传上游行为。
- **缺点**：`[...]` 与 `{ messages: [...] }` 的 API 行为差异仍需调用方自行留意。
