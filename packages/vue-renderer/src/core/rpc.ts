import type { CallOptions } from '@a2ui/web_core'
import type { FunctionCall } from '@a2ui/web_core/v1_0'
import type { A2uiClient } from './client'

/**
 * Calls a function the renderer does not implement. The processor sends a
 * `callAgentFunction` message through the outbound handler and resolves with the
 * agent's `agentFunctionResponse`, so the handler must be wired to a live agent.
 */
export function callAgentFunction<T = unknown>(
  client: A2uiClient,
  surfaceId: string,
  call: FunctionCall,
  options?: CallOptions,
): Promise<T> {
  return client.processor.callAgentFunction<T>(surfaceId, call, options)
}
