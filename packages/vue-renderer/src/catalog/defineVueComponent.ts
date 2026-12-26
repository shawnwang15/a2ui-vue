import type { ComponentApi } from '@a2ui/web_core'
import type { z } from 'zod'
import { markRaw, type Component } from 'vue'
import { A2uiVueHostElement } from '../host/hostElement'

/** Marks a catalog entry as rendered by a Vue component. */
export const VUE_COMPONENT_IMPLEMENTATION: unique symbol = Symbol('a2ui-vue:vue-component-implementation')

/** CSS display mode applied to the `<a2ui-vue-*>` host element. */
export type VueHostDisplay = 'block' | 'flex' | 'contents'

/**
 * A catalog entry that renders with a Vue component.
 *
 * It is a Web Component implementation as far as `@a2ui/web_core` is concerned,
 * so a Lit `Row` or `Card` can create its `<a2ui-vue-*>` host element like any
 * other; a2ui-vue then teleports the Vue component into that host.
 */
export interface VueComponentImplementation<Schema extends z.ZodTypeAny = z.ZodTypeAny>
  extends ComponentApi<Schema> {
  readonly tagName: string
  readonly element: CustomElementConstructor
  readonly component: Component
  readonly hostDisplay: VueHostDisplay
  readonly [VUE_COMPONENT_IMPLEMENTATION]: true
}

export interface DefineVueComponentOptions {
  /** Host tag name. Defaults to `a2ui-vue-<component name in kebab case>`. */
  readonly tagName?: string
  /**
   * CSS display mode of the `<a2ui-vue-*>` host element. Defaults to `'block'`,
   * which creates a real layout box so multi-root Vue fragments stay grouped
   * inside flex containers (`Row`/`Column`) and host ARIA attributes work
   * reliably across browsers. Pass `'flex'` for a column flex box, or
   * `'contents'` to opt into transparent wrapper semantics.
   */
  readonly hostDisplay?: VueHostDisplay
}

const hostConstructorsByTag = new Map<string, CustomElementConstructor>()

function toKebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

// `A2uiVueHostElement` holds no component-specific logic, so caching one
// subclass per tag name keeps repeated calls (HMR, multiple apps/catalogs)
// idempotent without leaking new tags into `window.customElements`.
function hostConstructorFor(tagName: string): CustomElementConstructor {
  let ctor = hostConstructorsByTag.get(tagName)
  if (!ctor) {
    ctor = class extends A2uiVueHostElement {}
    hostConstructorsByTag.set(tagName, ctor)
  }
  return ctor
}

/**
 * Pairs a component API (name and schema) with the Vue component that renders it.
 *
 * ```ts
 * export const vueButton = defineVueComponent(ButtonApi, MyButton)
 * export const catalog = extendCatalog(basicCatalog, { components: [vueButton] })
 * ```
 */
export function defineVueComponent<Api extends ComponentApi>(
  api: Api,
  component: Component,
  options: DefineVueComponentOptions = {},
): VueComponentImplementation<Api['schema']> {
  const tagName = options.tagName ?? `a2ui-vue-${toKebabCase(api.name)}`
  return {
    ...api,
    tagName,
    element: hostConstructorFor(tagName),
    component: markRaw(component),
    hostDisplay: options.hostDisplay ?? 'block',
    [VUE_COMPONENT_IMPLEMENTATION]: true,
  }
}

export function isVueComponentImplementation(value: unknown): value is VueComponentImplementation {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as Record<symbol, unknown>)[VUE_COMPONENT_IMPLEMENTATION] === true
  )
}
