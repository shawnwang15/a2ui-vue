import { effect, getValue, type ComponentNode } from '@a2ui/web_core'
import { shallowRef, toValue, watch, type MaybeRefOrGetter, type ShallowRef } from 'vue'
import { toA2uiViewProps } from '../catalog/props'

/**
 * Reactive view props of a resolved node (or a ref / getter returning one),
 * replaced whenever the node's own properties change.
 */
export function useNodeProps(
  node: MaybeRefOrGetter<ComponentNode | undefined>,
): Readonly<ShallowRef<Record<string, unknown>>> {
  const props = shallowRef<Record<string, unknown>>({})
  watch(
    () => toValue(node),
    (current, _previous, onCleanup) => {
      if (!current) {
        props.value = {}
        return
      }
      const stop = effect(() => {
        props.value = toA2uiViewProps(current, getValue(current.props))
      })
      onCleanup(stop)
    },
    { immediate: true, flush: 'sync' },
  )
  return props
}
