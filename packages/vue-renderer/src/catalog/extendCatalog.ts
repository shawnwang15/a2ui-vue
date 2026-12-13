import { Catalog, type ComponentApi, type FunctionApi, type FunctionImplementation } from '@a2ui/web_core'

export interface ExtendCatalogOptions {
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
   * `requiresUserActivation`, need a new `catalogId`.
   */
  readonly functions?: readonly FunctionImplementation[]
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
  return a === b || (a?.length === b?.length && (a ?? []).every((name, index) => name === b?.[index]))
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
export function extendCatalog(base: Catalog<ComponentApi>, options: ExtendCatalogOptions = {}): Catalog<ComponentApi> {
  const overrideComponents = options.components ?? []
  const overrideFunctions = options.functions ?? []
  const components = mergeByName([...base.components.values()], overrideComponents)
  const functions = mergeByName([...base.functions.values()], overrideFunctions)
  if (options.catalogId !== undefined && options.catalogId !== base.id) {
    return base.derive<ComponentApi, FunctionImplementation>({ catalogId: options.catalogId, components, functions })
  }
  assertSameContract(base.id, 'component', base.components, overrideComponents, sameComponentContract)
  assertSameContract(base.id, 'function', base.functions, overrideFunctions, sameFunctionContract)
  return base.copyWith<ComponentApi, FunctionImplementation>({ components, functions })
}
