import { effect, getValue, type ComponentNode } from '@a2ui/web_core'
import { getCurrentScope, onScopeDispose, shallowRef, type ShallowRef } from 'vue'
import { toA2uiViewProps } from '../catalog/props'

/** Reactive view props of a resolved node, replaced whenever the node's own properties change. */
export function useNodeProps(node: ComponentNode): ShallowRef<Record<string, unknown>> {
  const props = shallowRef<Record<string, unknown>>({})
  const stop = effect(() => {
    props.value = toA2uiViewProps(node, getValue(node.props))
  })
  if (getCurrentScope()) {
    onScopeDispose(stop)
  }
  return props
}
