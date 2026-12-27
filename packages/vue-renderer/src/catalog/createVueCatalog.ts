import {
  Catalog,
  validateMetadata,
  type A2uiMetadata,
  type ComponentApi,
  type FunctionApi,
  type FunctionImplementation,
} from '@a2ui/web_core'
import { A2UI_PROTOCOL_VERSION } from '../core/version'

export interface VueCatalogOptions<F extends FunctionApi = FunctionImplementation> {
  readonly id: string
  readonly components?: readonly ComponentApi[]
  /**
   * Functions the renderer implements, and agent-side functions it only
   * declares (no `execute`): calls to those go to the agent.
   */
  readonly functions?: readonly F[]
  readonly protocolVersion?: string
  /** The catalog's `title`, sent with `inlineCatalogs`. */
  readonly title?: string
  /** The catalog's `description`, sent with `inlineCatalogs`. */
  readonly description?: string
  /** Design guidelines for the agent (`instructions`), sent with `inlineCatalogs`. */
  readonly instructions?: string
  /** Catalog-level `metadata`, such as `extensions`, sent with `inlineCatalogs`. */
  readonly metadata?: A2uiMetadata
}

/** A catalog of its own, holding exactly the components and functions given. */
export function createVueCatalog<F extends FunctionApi = FunctionImplementation>(
  options: VueCatalogOptions<F>,
): Catalog<ComponentApi, F> {
  const { title, description, instructions, metadata } = options
  validateMetadata(metadata)
  return new Catalog<ComponentApi, F>(
    options.id,
    options.protocolVersion ?? A2UI_PROTOCOL_VERSION,
    [...(options.components ?? [])],
    [...(options.functions ?? [])],
    { title, description, instructions, ...(metadata && { extensionFields: { metadata } }) },
  )
}
