import type { ComponentApi } from '@a2ui/web_core'
import type { z } from 'zod'
import type { Component } from 'vue'
import { A2uiVueHostElement } from '../host/hostElement'

/** Marks a catalog entry as rendered by a Vue component. */
export const VUE_COMPONENT_IMPLEMENTATION: unique symbol = Symbol('a2ui-vue:vue-component-implementation')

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
  readonly [VUE_COMPONENT_IMPLEMENTATION]: true
}

export interface DefineVueComponentOptions {
  /** Host tag name. Defaults to `a2ui-vue-<component name in kebab case>`. */
  readonly tagName?: string
}

const tagNameCounts = new Map<string, number>()

function toKebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

// A custom element class can be defined under one tag name only, so every
// implementation gets its own class and tag.
function allocateTagName(name: string): string {
  const base = `a2ui-vue-${toKebabCase(name)}`
  const count = (tagNameCounts.get(base) ?? 0) + 1
  tagNameCounts.set(base, count)
  return count === 1 ? base : `${base}-${count}`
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
  return {
    ...api,
    tagName: options.tagName ?? allocateTagName(api.name),
    element: class extends A2uiVueHostElement {},
    component,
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
