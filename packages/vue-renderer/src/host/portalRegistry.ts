import type { ComponentNode } from '@a2ui/web_core'
import type { HostOwner } from './owner'

export interface HostedNode {
  /** The `<a2ui-vue-*>` element another framework created for the node. */
  readonly host: HTMLElement
  readonly node: ComponentNode
}

interface Entry {
  readonly node: ComponentNode
  readonly owner: HostOwner
}

/**
 * Per surface, the host elements that wait for Vue content, grouped by the
 * boundary that renders them. Vue learns of a host when it connects and forgets
 * it when it stays detached, so the set always mirrors the DOM.
 */
export class HostPortalRegistry {
  private static readonly bySurface = new WeakMap<object, HostPortalRegistry>()

  static forSurface(surface: object): HostPortalRegistry {
    let registry = HostPortalRegistry.bySurface.get(surface)
    if (!registry) {
      registry = new HostPortalRegistry()
      HostPortalRegistry.bySurface.set(surface, registry)
    }
    return registry
  }

  private readonly entries = new Map<HTMLElement, Entry>()
  private readonly listeners = new Map<HostOwner, Set<() => void>>()

  ownerOf(host: HTMLElement): HostOwner | undefined {
    return this.entries.get(host)?.owner
  }

  get(owner: HostOwner): readonly HostedNode[] {
    const nodes: HostedNode[] = []
    for (const [host, entry] of this.entries) {
      if (entry.owner === owner) {
        nodes.push({ host, node: entry.node })
      }
    }
    return nodes
  }

  add(host: HTMLElement, node: ComponentNode, owner: HostOwner): void {
    const previous = this.entries.get(host)
    if (previous && previous.node === node && previous.owner === owner) {
      return
    }
    this.entries.set(host, { node, owner })
    this.notify(owner)
    if (previous && previous.owner !== owner) {
      this.notify(previous.owner)
    }
  }

  delete(host: HTMLElement): void {
    const previous = this.entries.get(host)
    if (!previous) {
      return
    }
    this.entries.delete(host)
    this.notify(previous.owner)
  }

  subscribe(owner: HostOwner, listener: () => void): () => void {
    let listeners = this.listeners.get(owner)
    if (!listeners) {
      listeners = new Set()
      this.listeners.set(owner, listeners)
    }
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) {
        this.listeners.delete(owner)
      }
    }
  }

  private notify(owner: HostOwner): void {
    for (const listener of this.listeners.get(owner) ?? []) {
      listener()
    }
  }
}
