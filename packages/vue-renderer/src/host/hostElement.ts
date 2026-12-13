import type { ComponentContext, ComponentNode } from '@a2ui/web_core'
import { findHostOwner } from './owner'
import { HostPortalRegistry } from './portalRegistry'

/**
 * `<a2ui-vue-*>`: the element a Vue implementation renders in. It holds no
 * markup of its own. `A2uiNode` creates it around the Vue content and leaves
 * `node` unset; a non-Vue container creates it with a `node`, and Vue teleports
 * the component into it once it connects (see `HostedChildren`). Either way the
 * Vue side (`A2uiVueNode`) keeps its accessibility attributes.
 */
const HostBase: typeof HTMLElement =
  typeof HTMLElement === 'undefined' ? (class {} as unknown as typeof HTMLElement) : HTMLElement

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
    this.register()
  }

  connectedCallback(): void {
    this.style.display = 'contents'
    this.register()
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
    if (!node || !this.isConnected) {
      return
    }
    const surface = node.context?.dataContext.surface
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
