import type { MessageProcessor, RendererCapabilities } from '@a2ui/web_core'
import { A2UI_PROTOCOL_VERSION } from './version'

export interface A2uiCapabilitiesOptions {
  /**
   * Also sends the definition of each catalog as `inlineCatalogs`. Only for an
   * agent whose capabilities declare `acceptsInlineCatalogs: true`.
   */
  readonly includeInlineCatalogs?: boolean
}

/** Renderer capabilities for A2UI 1.0, keyed by protocol version as the wire format expects. */
export function getRendererCapabilities(
  processor: MessageProcessor,
  options: A2uiCapabilitiesOptions = {},
): RendererCapabilities {
  return processor.getRendererCapabilities({
    versions: [A2UI_PROTOCOL_VERSION],
    includeInlineCatalogs: options.includeInlineCatalogs,
  })
}
