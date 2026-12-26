// Protocol boundary: the only code in this package that talks to @a2ui/web_core's processor.
export { A2uiClient, createA2uiClient } from './core/client'
export type {
  A2uiClientOptions,
  A2uiInboundMessage,
  A2uiInboundPayload,
  A2uiRendererDataModel,
  A2uiRendererDataModelOptions,
  A2uiRendererMetadata,
  A2uiRendererMetadataOptions,
  A2uiValidationMode,
} from './core/client'
export { getRendererCapabilities } from './core/capabilities'
export type { A2uiCapabilitiesOptions } from './core/capabilities'
export {
  isActionMessage,
  isCallAgentFunctionMessage,
  isErrorMessage,
  isRendererFunctionResponseMessage,
} from './core/outbound'
export type { A2uiOutboundHandler, A2uiOutboundMessage } from './core/outbound'
export { callAgentFunction } from './core/rpc'
export { A2UI_MIME_TYPE, A2UI_PROTOCOL_VERSION } from './core/version'
export type {
  A2uiMetadata,
  A2uiWarningPayload,
  ActionDispatchOptions,
  CallOptions,
  ComponentApi,
  ComponentNode,
  ExecutionContext,
  Extensions,
  FunctionApi,
  FunctionImplementation,
  RendererCapabilities,
  RendererErrorMessage,
  SurfaceModel,
  ValidationConfig,
} from '@a2ui/web_core'
export type {
  AgentToRendererMessage,
  RendererFunctionResponseMessage,
  RendererToAgentMessage,
  ValidationResult,
} from '@a2ui/web_core/v1_0'

// Vue plugin and rendering components
export { A2UI_CONTEXT_KEY, A2UI_SURFACE_KEY, createA2ui, useA2ui, useA2uiTheme } from './plugin'
export type { A2uiPluginOptions } from './plugin'
export type {
  A2uiAccessibilityTargets,
  A2uiContext,
  A2uiErrorFallbackProps,
  A2uiSurfaceScope,
} from './plugin/context'
export { default as A2uiSurface } from './components/A2uiSurface.vue'
export { default as A2uiNode } from './components/A2uiNode.vue'
export { default as A2uiChild } from './components/A2uiChild.vue'

// @a2ui/web_core signals in Vue
export { useSignal } from './reactivity/useSignal'
export { useNodeProps } from './reactivity/useNodeProps'

// Component contract: how a Vue component, or a whole component library, joins a catalog
export {
  createVueCatalog,
  defineVueComponent,
  extendCatalog,
  isVueComponentImplementation,
  toA2uiViewProps,
  toA2uiViewValue,
  useA2uiComponent,
} from './catalog'
export type {
  A2uiCatalogComponent,
  A2uiChildRef,
  A2uiComponentProps,
  A2uiElementTarget,
  DefineVueComponentOptions,
  ExtendCatalogOptions,
  UseA2uiComponentResult,
  VueCatalogOptions,
  VueComponentImplementation,
  VueHostDisplay,
} from './catalog'

// Host-side theme and Markdown
export { defaultA2uiTheme, themeToClass, themeToStyle } from './theme'
export type { A2uiTheme } from './theme'
export { installMarkdown, renderMarkdown } from './markdown'
export type { MarkdownRenderer, MarkdownRendererOptions } from './markdown'

// Official basic catalog, re-exported as is
export {
  AudioPlayerApi,
  BASIC_CATALOG_ID,
  BASIC_COMPONENTS,
  BASIC_FUNCTIONS,
  ButtonApi,
  CardApi,
  CheckBoxApi,
  ChoicePickerApi,
  ColumnApi,
  DateTimeInputApi,
  DividerApi,
  IconApi,
  ImageApi,
  ListApi,
  ModalApi,
  RowApi,
  SliderApi,
  TabsApi,
  TextApi,
  TextFieldApi,
  VideoApi,
  basicCatalog,
  computeColorVariant,
  injectBasicCatalogStyles,
} from './basic'

// Authoring kit for custom catalogs
export { Catalog, createFunctionImplementation, sanitizeMediaUrl } from '@a2ui/web_core'
export {
  CommonSchemas,
  childList,
  componentId,
  dynamicBoolean,
  dynamicNumber,
  dynamicString,
  dynamicStringList,
  dynamicValue,
} from '@a2ui/web_core/v1_0'
