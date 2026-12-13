import { A2UI_MIME_TYPE, type A2uiInboundMessage, type A2uiOutboundMessage } from 'a2ui-vue'
import type { A2APart, A2AResult } from './a2a'

type A2uiPart = Extract<A2APart, { kind: 'data' }>

function isA2uiPart(part: A2APart): part is A2uiPart {
  return part.kind === 'data' && part.metadata?.mimeType === A2UI_MIME_TYPE && Array.isArray(part.data)
}

/** Every part of a result in reading order: its status message, then each artifact. */
export function partsOf(result: A2AResult): readonly A2APart[] {
  if (result.kind === 'message') {
    return result.parts
  }
  return [
    ...(result.status.message?.parts ?? []),
    ...(result.artifacts ?? []).flatMap((artifact) => artifact.parts),
  ]
}

/** The A2UI messages an agent sent, in order. */
export function a2uiMessagesFrom(result: A2AResult): A2uiInboundMessage[] {
  return partsOf(result)
    .filter(isA2uiPart)
    .flatMap((part) => part.data as A2uiInboundMessage[])
}

/** The plain text an agent sent. */
export function textFrom(result: A2AResult): string {
  return partsOf(result)
    .flatMap((part) => (part.kind === 'text' ? [part.text] : []))
    .join('\n\n')
}

export function textPart(text: string): A2APart {
  return { kind: 'text', text }
}

/** Wraps renderer-to-agent messages the way the A2A extension carries them. */
export function a2uiDataPart(messages: readonly A2uiOutboundMessage[]): A2APart {
  return { kind: 'data', data: [...messages], metadata: { mimeType: A2UI_MIME_TYPE } }
}
