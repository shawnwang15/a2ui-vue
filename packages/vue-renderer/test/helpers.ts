import { NodeResolver, peekValue, type ComponentNode, type ResolvedChildRef, type SurfaceModel } from '@a2ui/web_core'
import { toA2uiViewProps } from '../src/catalog/props'
import type { A2uiClient } from '../src/core/client'
import { resolveChildNode } from '../src/host/childLookup'

/** Resolves a surface into its node tree, as `A2uiSurface` does, and returns the root node. */
export function resolveRoot(client: A2uiClient, surfaceId = 'main'): ComponentNode {
  const surface = client.getSurface(surfaceId) as SurfaceModel
  if (!surface) {
    throw new Error(`Surface "${surfaceId}" does not exist`)
  }
  const resolver = new NodeResolver(surface, surface.defaultCatalog)
  const root = peekValue(resolver.rootNode)
  if (!root) {
    throw new Error(`Surface "${surfaceId}" has no root node`)
  }
  return root
}

/** The props a view would receive for `node`. */
export function viewProps(node: ComponentNode): Record<string, any> {
  return toA2uiViewProps(node, peekValue(node.props))
}

/** The node a child reference of `parent` points to. */
export function child(parent: ComponentNode, ref: string | ResolvedChildRef): ComponentNode {
  const node = resolveChildNode(parent, ref)
  if (!node) {
    const label = typeof ref === 'string' ? ref : `${ref.id}@${ref.basePath}`
    throw new Error(`Child "${label}" not found under "${parent.componentId}"`)
  }
  return node
}
