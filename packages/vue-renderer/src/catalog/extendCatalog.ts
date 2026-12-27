import {
  Catalog,
  validateMetadata,
  type A2uiMetadata,
  type ComponentApi,
  type FunctionApi,
  type FunctionImplementation,
} from '@a2ui/web_core'

export interface ExtendCatalogOptions<F extends FunctionApi = FunctionImplementation> {
  /**
   * Gives the result its own catalog id. The base entries are kept, so an agent
   * may mix the base components with the ones added here through `@catalogId`.
   * Without it the result replaces the base catalog under the same id, and may
   * only re-implement entries the base catalog already has.
   */
  readonly catalogId?: string
  /**
   * Entries that replace the base catalog's components of the same name. New
   * names, or a different schema, `allowedParents` or `allowedChildren`, need a
   * new `catalogId`.
   */
  readonly components?: readonly ComponentApi[]
  /**
   * Entries that replace the base catalog's functions of the same name. New
   * names, or a different schema, `returnType`, `allowedCallers` or
   * `requiresUserActivation`, need a new `catalogId`. An entry without
   * `execute` declares an agent-side function: calls to it go to the agent.
   */
  readonly functions?: readonly F[]
  /** The derived catalog's `title`, sent with `inlineCatalogs`. Requires a new `catalogId`. */
  readonly title?: string
  /** The derived catalog's `description`, sent with `inlineCatalogs`. Requires a new `catalogId`. */
  readonly description?: string
  /** Design guidelines for the agent (`instructions`), sent with `inlineCatalogs`. Requires a new `catalogId`. */
  readonly instructions?: string
  /** Catalog-level `metadata`, such as `extensions`, sent with `inlineCatalogs`. Requires a new `catalogId`. */
  readonly metadata?: A2uiMetadata
}

function mergeByName<T extends { readonly name: string }>(base: readonly T[], overrides: readonly T[]): T[] {
  const byName = new Map<string, T>()
  for (const entry of base) {
    byName.set(entry.name, entry)
  }
  for (const entry of overrides) {
    byName.set(entry.name, entry)
  }
  return [...byName.values()]
}

function sameNames(a?: readonly string[], b?: readonly string[]): boolean {
  if (a === b) {
    return true
  }
  if (!a || !b) {
    return false
  }
  const setA = new Set(a)
  const setB = new Set(b)
  return setA.size === setB.size && [...setA].every((name) => setB.has(name))
}

function sameComponentContract(original: ComponentApi, override: ComponentApi): boolean {
  return (
    original.schema === override.schema &&
    sameNames(original.allowedParents, override.allowedParents) &&
    sameNames(original.allowedChildren, override.allowedChildren)
  )
}

function sameFunctionContract(original: FunctionApi, override: FunctionApi): boolean {
  return (
    original.schema === override.schema &&
    original.returnType === override.returnType &&
    (original.allowedCallers ?? 'rendererOnly') === (override.allowedCallers ?? 'rendererOnly') &&
    (original.requiresUserActivation ?? false) === (override.requiresUserActivation ?? false)
  )
}

function assertSameContract<T extends { readonly name: string }>(
  catalogId: string,
  kind: 'component' | 'function',
  base: ReadonlyMap<string, T>,
  overrides: readonly T[],
  sameContract: (original: T, override: T) => boolean,
): void {
  for (const override of overrides) {
    const original = base.get(override.name)
    if (original && sameContract(original, override)) {
      continue
    }
    throw new Error(
      `[a2ui-vue] extendCatalog(): ${kind} "${override.name}" ${original ? 'changes the contract of' : 'is not in'} ` +
        `${catalogId}. A catalog id names one fixed set of components and functions that the agent and renderer ` +
        'agree on, so under the base id an entry may only re-implement an existing one. Pass a new catalogId to add ' +
        'or change entries.',
    )
  }
}

/**
 * Builds a catalog from `base` with some components or functions swapped.
 *
 * The catalog id is the schema an agent writes against, not who renders it, so
 * replacing `Button` under the basic catalog id changes the look of every
 * surface without the agent knowing. For the same reason, adding entries or
 * changing their contract requires a new `catalogId`; without one this throws.
 */
export function extendCatalog<B extends FunctionApi = FunctionImplementation, F extends FunctionApi = B>(
  base: Catalog<ComponentApi, B>,
  options: ExtendCatalogOptions<F> = {},
): Catalog<ComponentApi, B | F> {
  const overrideComponents = options.components ?? []
  const overrideFunctions = options.functions ?? []
  const components = mergeByName<ComponentApi>([...base.components.values()], overrideComponents)
  const functions = mergeByName<B | F>([...base.functions.values()], overrideFunctions)
  if (options.catalogId !== undefined && options.catalogId !== base.id) {
    validateMetadata(options.metadata)
    const derived = base.derive<ComponentApi, B | F>({
      catalogId: options.catalogId,
      components,
      functions,
      instructions: options.instructions,
    })
    if (options.title === undefined && options.description === undefined && options.metadata === undefined) {
      return derived
    }
    const extensionFields = options.metadata
      ? { ...derived.extensionFields, metadata: options.metadata }
      : derived.extensionFields
    return new Catalog<ComponentApi, B | F>(
      derived.id,
      derived.protocolVersion,
      [...derived.components.values()],
      [...derived.functions.values()],
      {
        themeSchema: derived.themeSchema,
        instructions: derived.instructions,
        schemaUri: derived.schemaUri,
        title: options.title,
        description: options.description,
        declaredProtocolVersion: derived.declaredProtocolVersion,
        declaresCatalogId: derived.declaresCatalogId,
        declaresComponents: derived.declaresComponents,
        functionsLayout: derived.functionsLayout,
        unions: derived.unions,
        defs: derived.defs,
        extensionFields,
        commonTypesUri: derived.commonTypesUri,
        themeLocation: derived.themeLocation,
        defModels: derived.defModels,
      },
    )
  }
  const documentFields = (['title', 'description', 'instructions', 'metadata'] as const).filter(
    (key) => options[key] !== undefined,
  )
  if (documentFields.length > 0) {
    throw new Error(
      `[a2ui-vue] extendCatalog(): setting ${documentFields.join(', ')} changes the document of ${base.id}. ` +
        'Pass a new catalogId to derive a catalog with its own metadata.',
    )
  }
  assertSameContract(base.id, 'component', base.components, overrideComponents, sameComponentContract)
  assertSameContract<FunctionApi>(base.id, 'function', base.functions, overrideFunctions, sameFunctionContract)
  return base.copyWith<ComponentApi, B | F>({ components, functions })
}
