import { getCurrentScope, onScopeDispose, shallowRef, watch, type Ref, type ShallowRef } from 'vue'
import type { HostOwner } from './owner'
import type { HostedNode, HostPortalRegistry } from './portalRegistry'

/** The hosts a boundary renders, kept in step with the surface registry. */
export function useHostedNodes(
  registry: Ref<HostPortalRegistry | undefined>,
  owner: () => HostOwner,
): ShallowRef<readonly HostedNode[]> {
  const nodes = shallowRef<readonly HostedNode[]>([])
  let unsubscribe: (() => void) | undefined
  watch(
    [registry, owner],
    ([next, key]) => {
      unsubscribe?.()
      unsubscribe = undefined
      if (!next) {
        nodes.value = []
        return
      }
      nodes.value = next.get(key)
      unsubscribe = next.subscribe(key, () => {
        nodes.value = next.get(key)
      })
    },
    { immediate: true },
  )
  if (getCurrentScope()) {
    onScopeDispose(() => unsubscribe?.())
  }
  return nodes
}
