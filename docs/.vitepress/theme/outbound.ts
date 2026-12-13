import { shallowRef } from 'vue'
import type { A2uiOutboundMessage } from 'a2ui-vue'

/** What the embedded demos' renderer sent to the agent, newest last. */
export const outbound = shallowRef<readonly A2uiOutboundMessage[]>([])

export function record(message: A2uiOutboundMessage): void {
  outbound.value = [...outbound.value, message]
}
