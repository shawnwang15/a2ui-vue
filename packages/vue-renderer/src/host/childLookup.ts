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

type ChildRef = string | ResolvedChildRef | null | undefined

/** The parent's live child nodes by component id and data path, in property order. */
function childIndex(parent: ComponentNode): Map<string, ComponentNode[]> {
  const props = peekValue(parent.props)
  let cache = caches.get(parent)
  if (!cache || cache.props !== props) {
    const byKey = new Map<string, ComponentNode[]>()
    collect(props, byKey)
    cache = { props, byKey }
    caches.set(parent, cache)
  }
  return cache.byKey
}

function keyOf(parent: ComponentNode, ref: ChildRef): string | undefined {
  if (ref === undefined || ref === null || ref === '') {
    return undefined
  }
  const componentId = typeof ref === 'string' ? ref : ref.id
  const dataPath = typeof ref === 'string' ? parent.dataPath : (ref.basePath ?? parent.dataPath)
  return componentId ? `${componentId}\u0000${dataPath}` : undefined
}

/**
 * The child node a view's prop refers to. Child props carry a component id, or
 * `{ id, basePath }` for list items, and the parent node's properties hold the
 * live nodes; this finds the one that matches.
 *
 * Returns `undefined` for a child that has not arrived yet, and for an id the
 * component's schema does not declare as a child reference.
 */
export function resolveChildNode(parent: ComponentNode, ref: ChildRef): ComponentNode | undefined {
  const key = keyOf(parent, ref)
  return key === undefined ? undefined : childIndex(parent).get(key)?.[0]
}

/**
 * The child nodes a list of references refers to, as `resolveChildNode` finds
 * them. A parent that references one component more than once holds a node
 * for each reference, so the second reference to an id gets the second node.
 */
export function resolveChildNodes(parent: ComponentNode, refs: readonly ChildRef[]): ComponentNode[] {
  const index = childIndex(parent)
  const seen = new Map<string, number>()
  const nodes: ComponentNode[] = []
  for (const ref of refs) {
    const key = keyOf(parent, ref)
    if (key === undefined) {
      continue
    }
    const occurrence = seen.get(key) ?? 0
    seen.set(key, occurrence + 1)
    const node = index.get(key)?.[occurrence]
    if (node) {
      nodes.push(node)
    }
  }
  return nodes
}
