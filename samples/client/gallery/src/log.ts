import { shallowRef } from 'vue'
import type { A2uiOutboundMessage } from 'a2ui-vue'

/** The last messages the renderer emitted, newest last. */
export const outbound = shallowRef<readonly A2uiOutboundMessage[]>([])

export function push(message: A2uiOutboundMessage): void {
  outbound.value = [...outbound.value.slice(-19), message]
}
