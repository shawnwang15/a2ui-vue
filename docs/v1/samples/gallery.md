# 组件画廊

一个纯前端示例：用 a2ui-vue 渲染静态的 A2UI 1.0 消息，不需要 Agent。

## 运行

```bash
pnpm install
pnpm build:lib          # 示例使用构建后的包
pnpm dev:gallery        # http://localhost:4000
```

## 它展示了什么

- **官方 Basic Catalog v1.0 示例。** 画廊列出 `google/A2UI`（`catalogs/basic/v1/examples`）的 43 个 JSON 示例：7 个脚手架，以及 36 个卡片和交互场景。
- **全部官方组件。** “Kitchen sink”示例用到了 basic catalog 的全部 18 个组件，包括各种 variant、校验和列表模板。
- **一个自定义组件。** `Badge` 不在 basic catalog 里。它用 `defineVueComponent` 在第二个 catalog 中拥有自己的 API，Agent 通过组件上的 `@catalogId` 选用它。
- **渲染器发回了什么。** 与示例交互，右侧的日志里会出现它发出的 action。
- **界面背后的消息。** 勾选 “Show messages” 可以看到生成本示例的 A2UI 消息。
- **图标字形。** 示例加载了 Material Icons 字体，官方 `Icon` 组件需要它才能画出图标。

## 各部分在哪里

| 路径                                           | 作用                          |
| ---------------------------------------------- | ----------------------------- |
| `samples/client/gallery/src/examples.ts`       | 示例列表                      |
| `samples/client/gallery/src/official-v1/`      | 官方 Basic Catalog v1.0 示例  |
| `samples/client/gallery/src/kitchen-sink.json` | 用到全部组件的示例            |
| `samples/client/gallery/src/badge.ts`          | 自定义组件及其 catalog        |
| `samples/client/gallery/src/App.vue`           | 页面：导航、surface、日志     |

用 `pnpm sync:official-examples` 刷新官方文件。要添加本地示例，放一个含 A2UI 1.0 消息的 JSON 文件，并在 `src/examples.ts` 中登记。
