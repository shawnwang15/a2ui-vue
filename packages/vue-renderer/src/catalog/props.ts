import {
  ResolvedBinding,
  isComponentNode,
  isWritable,
  type ComponentNode,
  type NodeProps,
  type ResolvedChildRef,
} from '@a2ui/web_core'

/** How a child component reaches a view: its component id, or `{ id, basePath }` for list items. */
export type A2uiChildRef = string | ResolvedChildRef

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object') {
    return false
  }
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

/**
 * Converts one resolved node value into its view form. The node layer hands out
 * `ResolvedBinding`s, live child `ComponentNode`s and nested plain data; a view
 * gets plain values, child references, and data with nested bindings unwrapped.
 */
export function toA2uiViewValue(parent: ComponentNode, value: unknown): unknown {
  if (isComponentNode(value)) {
    return value.dataPath !== parent.dataPath
      ? { id: value.componentId, basePath: value.dataPath }
      : value.componentId
  }
  if (value instanceof ResolvedBinding) {
    return toA2uiViewValue(parent, value.value)
  }
  if (Array.isArray(value)) {
    return value.map((item) => toA2uiViewValue(parent, item))
  }
  if (isPlainObject(value)) {
    return toA2uiViewProps(parent, value)
  }
  return value
}

const NOOP_SETTER = (): void => {}

/**
 * Converts `ComponentNode.props` into the props a view receives: each binding
 * becomes its value plus a `setXxx` setter, and each child becomes a reference
 * `A2uiChild` can resolve.
 */
export function toA2uiViewProps(parent: ComponentNode, props: NodeProps): Record<string, unknown> {
  const result: Record<string, unknown> = {}
  for (const [key, inner] of Object.entries(props)) {
    if (inner instanceof ResolvedBinding) {
      result[key] = toA2uiViewValue(parent, inner.value)
      result[`set${key.charAt(0).toUpperCase()}${key.slice(1)}`] = isWritable(inner)
        ? inner.set
        : NOOP_SETTER
    } else {
      result[key] = toA2uiViewValue(parent, inner)
    }
  }
  return result
}
