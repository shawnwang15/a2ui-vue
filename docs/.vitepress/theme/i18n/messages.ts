export type DocsLocale = 'zh' | 'en'

export interface DocsCopy {
  readonly locale: DocsLocale
  readonly langSwitch: string
  readonly appearance: string
  readonly appearanceLight: string
  readonly appearanceDark: string
  readonly appearanceSystem: string
  readonly preview: string
  readonly messages: string
  readonly data: string
  readonly events: string
  readonly vue: string
  readonly copy: string
  readonly copied: string
  readonly reset: string
  readonly format: string
  readonly run: string
  readonly openExample: string
  readonly source: string
  readonly emptyEvents: string
  readonly emptyData: string
  readonly emptyPreview: string
  readonly loading: string
  readonly jsonError: string
  readonly protocolError: string
  readonly rawError: string
  readonly lastGood: string
  readonly official: string
  readonly vueComponents: string
  readonly nextMessage: string
  readonly playAll: string
  readonly chooseExample: string
  readonly packageManager: string
  readonly homeIntegrate: string
  readonly homeNext: string
  readonly homeStart: string
  readonly homeStartLead: string
  readonly homeExamples: string
  readonly homeExamplesLead: string
  readonly homeCustomize: string
  readonly homeCustomizeLead: string
  readonly footerA2ui: string
  readonly stepCreate: string
  readonly stepRender: string
  readonly stepBind: string
  readonly stepAction: string
  readonly stepUpdate: string
  readonly stepCreateHint: string
  readonly stepRenderHint: string
  readonly stepBindHint: string
  readonly stepActionHint: string
  readonly stepUpdateHint: string
  readonly missingComponent: string
  readonly missingComponentHint: string
  readonly examplesTitle: string
  readonly examplesLead: string
  readonly restaurant: string
  readonly restaurantLead: string
  readonly coffee: string
  readonly coffeeLead: string
  readonly form: string
  readonly formLead: string
  readonly incremental: string
  readonly incrementalLead: string
  readonly custom: string
  readonly customLead: string
  readonly theme: string
  readonly themeLead: string
  readonly gettingStarted: string
  readonly dataLab: string
  readonly formLab: string
  readonly actionLab: string
  readonly primaryColor: string
  readonly radius: string
  readonly mode: string
  readonly light: string
  readonly dark: string
}

export const COPY: Record<DocsLocale, DocsCopy> = {
  zh: {
    locale: 'zh',
    langSwitch: 'English',
    appearance: '外观',
    appearanceLight: '浅色',
    appearanceDark: '深色',
    appearanceSystem: '跟随系统',
    preview: '预览',
    messages: '消息',
    data: '数据',
    events: '事件',
    vue: 'Vue',
    copy: '复制',
    copied: '已复制',
    reset: '重置',
    format: '格式化',
    run: '运行',
    openExample: '在示例页打开',
    source: '查看完整源码',
    emptyEvents: '还没有事件。试着点击界面上的按钮。',
    emptyData: '这个界面还没有数据。',
    emptyPreview: '运行消息后，这里会显示真实渲染结果。',
    loading: '正在渲染…',
    jsonError: 'JSON 无法解析',
    protocolError: '渲染器拒绝了这条消息',
    rawError: '查看原始错误',
    lastGood: '已保留上一次成功渲染的结果。',
    official: '官方默认组件',
    vueComponents: '自定义 Vue 组件',
    nextMessage: '下一条消息',
    playAll: '一次运行全部',
    chooseExample: '选择示例',
    packageManager: '包管理器',
    homeIntegrate: '接入你的 Vue 应用',
    homeNext: '下一步',
    homeStart: '快速上手',
    homeStartLead: '在自己的项目中使用。',
    homeExamples: '探索示例',
    homeExamplesLead: '查看其他交互场景。',
    homeCustomize: '定制组件',
    homeCustomizeLead: '使用自己的设计系统。',
    footerA2ui: 'A2UI 官方网站',
    stepCreate: '声明界面结构',
    stepRender: '映射为 Vue 组件',
    stepBind: '本地同步表单状态',
    stepAction: '向 Agent 回传事件',
    stepUpdate: '增量修改界面数据',
    stepCreateHint: 'Agent 发送 createSurface，指定组件目录（catalogId）、节点树与初始数据，全程只传声明式数据，不传可执行脚本。',
    stepRenderHint: '模板中按 surface-id 挂载 <A2uiSurface />，将节点渲染为真实的 Vue 组件；既可用内置的官方基础组件，也能替换成你自己的组件库。',
    stepBindHint: '座位选择器通过 @path 绑定到 /seating。用户切换到“露台”时，直接更新客户端本地数据模型为 ["patio"]，无需等待远端响应。',
    stepActionHint: '用户点击“确认订位”时，渲染器自动读取按钮关联的上下文数据，通过 onOutbound 回调发出结构化的 action 消息。',
    stepUpdateHint: '若 19:00 已无空位，Agent 只需下发 updateDataModel 把 /time 改为 "19:30"，界面原位刷新，不必重新生成整张卡片。',
    missingComponent: '找不到组件',
    missingComponentHint: '请检查组件 ID，或继续发送包含该组件的更新消息。',
    examplesTitle: '交互示例',
    examplesLead: '每个示例都用真实渲染器运行。你可以查看消息、数据和事件，也可以改 JSON 再运行。',
    restaurant: '餐厅预订',
    restaurantLead: '选择餐厅，填写预订信息。这里用本地消息模拟 Agent 回复，不会实际订位。',
    coffee: '咖啡订单',
    coffeeLead: '在消息中修改单品价格，观察列表如何复用模板。订单合计由消息单独提供。',
    form: '表单校验',
    formLead: '输入名字，观察数据变化。清空必填项，看看提交按钮会怎样。',
    incremental: '增量更新',
    incrementalLead: '前四条消息建好列表。再发两条，先追加餐厅，再给每家餐厅加上预订按钮。',
    custom: '自定义 Vue 组件',
    customLead: '同一份消息，换成你的按钮和输入框。',
    theme: '主题实验室',
    themeLead: '主色、圆角、深浅模式。',
    gettingStarted: '第一个可点击界面',
    dataLab: '修改数据',
    formLab: '填写表单',
    actionLab: '提交操作',
    primaryColor: '主色',
    radius: '圆角',
    mode: '模式',
    light: '浅色',
    dark: '深色',
  },
  en: {
    locale: 'en',
    langSwitch: '中文',
    appearance: 'Appearance',
    appearanceLight: 'Light',
    appearanceDark: 'Dark',
    appearanceSystem: 'System',
    preview: 'Preview',
    messages: 'Messages',
    data: 'Data',
    events: 'Events',
    vue: 'Vue',
    copy: 'Copy',
    copied: 'Copied',
    reset: 'Reset',
    format: 'Format',
    run: 'Run',
    openExample: 'Open in examples',
    source: 'View full source',
    emptyEvents: 'No events yet. Try a button in the preview.',
    emptyData: 'This surface has no data yet.',
    emptyPreview: 'Run the messages to see the real renderer output.',
    loading: 'Rendering…',
    jsonError: 'This JSON could not be parsed',
    protocolError: 'The renderer rejected this message',
    rawError: 'Show the original error',
    lastGood: 'The last successful render is still shown.',
    official: 'Official components',
    vueComponents: 'Custom Vue components',
    nextMessage: 'Next message',
    playAll: 'Run all',
    chooseExample: 'Choose an example',
    packageManager: 'Package manager',
    homeIntegrate: 'Add it to your Vue app',
    homeNext: 'Next',
    homeStart: 'Getting started',
    homeStartLead: 'Use it in your own project.',
    homeExamples: 'Explore examples',
    homeExamplesLead: 'See other interactive scenes.',
    homeCustomize: 'Customize components',
    homeCustomizeLead: 'Bring your own design system.',
    footerA2ui: 'A2UI website',
    stepCreate: 'Declare the UI structure',
    stepRender: 'Map to Vue components',
    stepBind: 'Sync form state locally',
    stepAction: 'Send actions to the agent',
    stepUpdate: 'Update UI data incrementally',
    stepCreateHint:
      'The agent sends createSurface with a catalogId, component tree, and initial data—strictly declarative data, never executable scripts.',
    stepRenderHint:
      'Mount <A2uiSurface /> by surface-id to render real Vue components. Use the built-in basic catalog or swap in your own component library.',
    stepBindHint:
      'The seat picker binds to /seating via @path. Switching to Patio updates the local model to ["patio"] immediately, without a round trip.',
    stepActionHint:
      'Clicking the button reads its bound context and emits a structured action message through the onOutbound callback.',
    stepUpdateHint:
      'If 19:00 is full, the agent sends updateDataModel to change /time to "19:30" and updates the card in place without rebuilding it.',
    missingComponent: 'Missing component',
    missingComponentHint: 'Check the component id, or send a later update that defines it.',
    examplesTitle: 'Examples',
    examplesLead:
      'Every example uses the real renderer. Inspect messages, data and events, or edit the JSON and run it again.',
    restaurant: 'Restaurant booking',
    restaurantLead:
      'Pick a restaurant and submit a reservation. Replies are simulated locally; no booking is made.',
    coffee: 'Coffee order',
    coffeeLead: 'Edit an item price in Messages. The list uses a shared template; totals are supplied separately.',
    form: 'Form validation',
    formLead: 'Enter a name and watch the model update. Clear the field to disable the button.',
    incremental: 'Incremental updates',
    incrementalLead:
      'Four messages build the list. Step forward to add a restaurant, then give every row a button.',
    custom: 'Custom Vue components',
    customLead: 'The same messages, drawn with your button and field.',
    theme: 'Theme lab',
    themeLead: 'Primary color, radius, light and dark.',
    gettingStarted: 'The first clickable surface',
    dataLab: 'Edit data',
    formLab: 'Fill a form',
    actionLab: 'Submit an action',
    primaryColor: 'Primary color',
    radius: 'Radius',
    mode: 'Mode',
    light: 'Light',
    dark: 'Dark',
  },
}
