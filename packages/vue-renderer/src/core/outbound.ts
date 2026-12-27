import type { OutboundActionMessage, OutboundMessageListener, RendererErrorMessage } from '@a2ui/web_core'
import type { CallAgentFunctionMessage, RendererFunctionResponseMessage } from '@a2ui/web_core/v1_0'

/**
 * Everything a renderer sends to the agent: `action`, `callAgentFunction`,
 * `rendererFunctionResponse` and `error` envelopes, all versioned `1.0`.
 */
export type A2uiOutboundMessage = Parameters<OutboundMessageListener>[0]

export type A2uiOutboundHandler = (message: A2uiOutboundMessage) => void | Promise<void>

export function isActionMessage(message: A2uiOutboundMessage): message is OutboundActionMessage {
  return 'action' in message
}

export function isCallAgentFunctionMessage(
  message: A2uiOutboundMessage,
): message is CallAgentFunctionMessage {
  return 'callAgentFunction' in message
}

export function isRendererFunctionResponseMessage(
  message: A2uiOutboundMessage,
): message is RendererFunctionResponseMessage {
  return 'rendererFunctionResponse' in message
}

export function isErrorMessage(message: A2uiOutboundMessage): message is RendererErrorMessage {
  return 'error' in message
}
