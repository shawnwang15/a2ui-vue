import type { ComponentContext, ComponentNode } from '@a2ui/web_core'
import { dispatchA2uiElementConnected } from '@a2ui/web_core/universal/host'
import { findHostOwner, findSurfaceOf } from './owner'
import { HostPortalRegistry } from './portalRegistry'

/**
 * `<a2ui-vue-*>`: the element a Vue implementation renders in. It holds no
 * markup of its own. `A2uiNode` creates it around the Vue content and marks it
 * as direct; a non-Vue container creates it with a `node`, and Vue teleports
 * the component into it once it connects (see `HostedChildren`). Either way the
 * Vue side (`A2uiVueNode`) keeps its accessibility attributes and `weight`.
 */
const HostBase: typeof HTMLElement =
  typeof HTMLElement === 'undefined' ? (class {} as unknown as typeof HTMLElement) : HTMLElement

const directHosts = new WeakSet<object>()

/**
 * Marks a host that `A2uiNode` renders itself. Its content is already in the
 * Vue tree, so it must not be registered for a second, Teleported render.
 */
export function markDirectHost(host: object): void {
  directHosts.add(host)
}

function hostDisplayOf(node: ComponentNode | undefined): 'block' | 'flex' | 'contents' {
  const display = (node?.impl as { hostDisplay?: unknown } | undefined)?.hostDisplay
  return display === 'flex' || display === 'contents' ? display : 'block'
}

export function applyHostDisplay(host: HTMLElement, mode: 'block' | 'flex' | 'contents'): void {
  if (mode === 'contents') {
    host.style.display = 'contents'
    host.style.removeProperty('flex-direction')
    host.style.removeProperty('min-width')
  } else if (mode === 'flex') {
    host.style.display = 'flex'
    host.style.flexDirection = 'column'
    host.style.minWidth = '0'
  } else {
    host.style.display = 'block'
    host.style.minWidth = '0'
    host.style.removeProperty('flex-direction')
  }
}

export class A2uiVueHostElement extends HostBase {
  private _node?: ComponentNode
  private _registry?: HostPortalRegistry
  context?: ComponentContext

  get node(): ComponentNode | undefined {
    return this._node
  }

  set node(node: ComponentNode | undefined) {
    this._node = node
    this.context = node?.context
    applyHostDisplay(this, hostDisplayOf(node))
    this.register()
  }

  connectedCallback(): void {
    applyHostDisplay(this, hostDisplayOf(this._node))
    this.register()
    dispatchA2uiElementConnected(this)
  }

  disconnectedCallback(): void {
    // Containers move elements around synchronously; release only once the
    // element really stayed detached.
    queueMicrotask(() => {
      if (!this.isConnected) {
        this.release()
      }
    })
  }

  private register(): void {
    const node = this._node
    if (!node || !this.isConnected || directHosts.has(this)) {
      return
    }
    // The surface root marks its DOM element; `node.context` is deprecated in
    // web_core and only a fallback for containers outside any surface root.
    const surface = findSurfaceOf(this) ?? node.context?.dataContext.surface
    if (!surface) {
      return
    }
    const registry = HostPortalRegistry.forSurface(surface)
    if (this._registry !== registry) {
      this._registry?.delete(this)
      this._registry = registry
    }
    registry.add(this, node, findHostOwner(this) ?? null)
  }

  private release(): void {
    this._registry?.delete(this)
    this._registry = undefined
  }
}
