import type { MessageProcessor, RendererCapabilities } from '@a2ui/web_core'
import { A2UI_PROTOCOL_VERSION } from './version'

/** Renderer capabilities for A2UI 1.0, keyed by protocol version as the wire format expects. */
export function getRendererCapabilities(processor: MessageProcessor): RendererCapabilities {
  return processor.getRendererCapabilities({ versions: [A2UI_PROTOCOL_VERSION] })
}
