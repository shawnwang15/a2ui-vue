/**
 * Host elements that another framework's container created (a Lit `Row` or
 * `Card` holding a Vue component) need to know which Vue boundary renders their
 * content. A boundary marks the DOM element it created with an owner key; a host
 * then resolves to the nearest marked ancestor.
 */
export type HostOwner = object | null

const owners = new WeakMap<Element, HostOwner>()

export function markHostOwner(element: Element | null | undefined, owner: HostOwner): void {
  if (element) {
    owners.set(element, owner)
  }
}

/** The owner of the nearest boundary above `element`, or `undefined` when there is none. */
export function findHostOwner(element: Element): HostOwner | undefined {
  let current: Node | null = element.parentNode
  while (current) {
    if (current instanceof Element) {
      const owner = owners.get(current)
      if (owner !== undefined) {
        return owner
      }
    } else if (typeof ShadowRoot !== 'undefined' && current instanceof ShadowRoot) {
      current = current.host
      continue
    }
    current = current.parentNode
  }
  return undefined
}
