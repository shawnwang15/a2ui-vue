import { Catalog, type ComponentApi, type FunctionImplementation } from '@a2ui/web_core'
import { A2UI_PROTOCOL_VERSION } from '../core/version'

export interface VueCatalogOptions {
  readonly id: string
  readonly components?: readonly ComponentApi[]
  readonly functions?: readonly FunctionImplementation[]
  readonly protocolVersion?: string
}

/** A catalog of its own, holding exactly the components and functions given. */
export function createVueCatalog(options: VueCatalogOptions): Catalog<ComponentApi> {
  return new Catalog(
    options.id,
    options.protocolVersion ?? A2UI_PROTOCOL_VERSION,
    [...(options.components ?? [])],
    [...(options.functions ?? [])],
  )
}
