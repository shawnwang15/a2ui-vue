import { isComponentNode, peekValue, ResolvedBinding, type ComponentNode, type ResolvedChildRef } from '@a2ui/web_core'

interface ChildIndexCache {
  props: unknown
  byKey: Map<string, ComponentNode[]>
}

const caches = new WeakMap<ComponentNode, ChildIndexCache>()

function collect(value: unknown, into: Map<string, ComponentNode[]>): void {
  if (isComponentNode(value)) {
    const key = `${value.componentId}\u0000${value.dataPath}`
    const list = into.get(key)
    if (list) {
      list.push(value)
    } else {
      into.set(key, [value])
    }
    return
  }
  if (value instanceof ResolvedBinding) {
    collect(value.value, into)
    return
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      collect(item, into)
    }
    return
  }
  if (value && typeof value === 'object') {
    const proto = Object.getPrototypeOf(value)
    if (proto === Object.prototype || proto === null) {
      for (const item of Object.values(value)) {
        collect(item, into)
      }
    }
  }
}

/**
 * The child node a view's prop refers to. Child props carry a component id, or
 * `{ id, basePath }` for list items, and the parent node's properties hold the
 * live nodes; this finds the one that matches.
 *
 * Returns `undefined` for a child that has not arrived yet, and for an id the
 * component's schema does not declare as a child reference.
 */
export function resolveChildNode(
  parent: ComponentNode,
  ref: string | ResolvedChildRef | null | undefined,
): ComponentNode | undefined {
  if (ref === undefined || ref === null || ref === '') {
    return undefined
  }
  const componentId = typeof ref === 'string' ? ref : ref.id
  const dataPath = typeof ref === 'string' ? parent.dataPath : (ref.basePath ?? parent.dataPath)
  if (!componentId) {
    return undefined
  }
  const props = peekValue(parent.props)
  let cache = caches.get(parent)
  if (!cache || cache.props !== props) {
    const byKey = new Map<string, ComponentNode[]>()
    collect(props, byKey)
    cache = { props, byKey }
    caches.set(parent, cache)
  }
  return cache.byKey.get(`${componentId}\u0000${dataPath}`)?.[0]
}
