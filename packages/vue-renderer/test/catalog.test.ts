import { describe, expect, it } from 'vitest'
import type { Component } from 'vue'
import { basicCatalog, ButtonApi, TextApi } from '@a2ui/web_core/v1_0'
import { z } from 'zod'
import { createVueCatalog } from '../src/catalog/createVueCatalog'
import { defineVueComponent, isVueComponentImplementation } from '../src/catalog/defineVueComponent'
import { extendCatalog } from '../src/catalog/extendCatalog'

const BASIC_CATALOG_ID = 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json'
const BASIC_COMPONENTS = [
  'Text',
  'Image',
  'Icon',
  'Video',
  'AudioPlayer',
  'Row',
  'Column',
  'List',
  'Card',
  'Tabs',
  'Modal',
  'Divider',
  'Button',
  'TextField',
  'CheckBox',
  'ChoicePicker',
  'Slider',
  'DateTimeInput',
]

const StubView: Component = { render: () => null }

describe('component contract', () => {
  it('ships the official basic catalog with its 18 renderable components', () => {
    expect(basicCatalog.id).toBe(BASIC_CATALOG_ID)
    expect(basicCatalog.protocolVersion).toBe('1.0')
    expect([...basicCatalog.components.keys()]).toEqual(BASIC_COMPONENTS)
    for (const component of basicCatalog.components.values()) {
      expect(component.tagName, component.name).toMatch(/^a2ui-/)
    }
  })

  it('pairs a component API with a Vue component without touching the schema', () => {
    const implementation = defineVueComponent(ButtonApi, StubView)

    expect(implementation.name).toBe('Button')
    expect(implementation.schema).toBe(ButtonApi.schema)
    expect(implementation.tagName).toBe('a2ui-vue-button')
    expect(isVueComponentImplementation(implementation)).toBe(true)
    expect(isVueComponentImplementation(ButtonApi)).toBe(false)
  })

  it('gives each implementation of a name its own host tag', () => {
    const first = defineVueComponent(TextApi, StubView)
    const second = defineVueComponent(TextApi, StubView, { tagName: 'a2ui-vue-heading' })

    expect(first.tagName).not.toBe(second.tagName)
    expect(first.element).not.toBe(second.element)
  })

  it('replaces components under the base catalog id', () => {
    const vueButton = defineVueComponent(ButtonApi, StubView)
    const catalog = extendCatalog(basicCatalog, { components: [vueButton] })

    expect(catalog.id).toBe(BASIC_CATALOG_ID)
    expect(catalog.components.size).toBe(basicCatalog.components.size)
    expect(catalog.components.get('Button')).toBe(vueButton)
    expect(catalog.components.get('Text')).toBe(basicCatalog.components.get('Text'))
    // The base catalog is left alone.
    expect(basicCatalog.components.get('Button')).not.toBe(vueButton)
  })

  it('re-implements a function under the base catalog id when its contract is unchanged', () => {
    const formatString = basicCatalog.functions.get('formatString')!
    const custom = { ...formatString, execute: () => 'custom' }
    const catalog = extendCatalog(basicCatalog, { functions: [custom] })

    expect(catalog.id).toBe(BASIC_CATALOG_ID)
    expect(catalog.functions.get('formatString')).toBe(custom)
  })

  it('refuses to add a component or function under the base catalog id', () => {
    const rating = { name: 'Rating', schema: z.object({ value: z.number() }).strict() }
    const shout = { name: 'shout', returnType: 'string', schema: z.object({ text: z.string() }), execute: () => '' }

    expect(() => extendCatalog(basicCatalog, { components: [rating] })).toThrow(/component "Rating" is not in/)
    expect(() => extendCatalog(basicCatalog, { catalogId: BASIC_CATALOG_ID, functions: [shout] })).toThrow(
      /function "shout" is not in/,
    )
  })

  it('refuses to change the contract of an entry under the base catalog id', () => {
    const looseButton = defineVueComponent({ ...ButtonApi, schema: ButtonApi.schema.passthrough() }, StubView)
    const formatString = basicCatalog.functions.get('formatString')!
    const agentCallable = { ...formatString, allowedCallers: 'rendererOrAgent' as const }

    expect(() => extendCatalog(basicCatalog, { components: [looseButton] })).toThrow(
      /component "Button" changes the contract of/,
    )
    expect(() => extendCatalog(basicCatalog, { functions: [agentCallable] })).toThrow(
      /function "formatString" changes the contract of/,
    )
  })

  it('derives a catalog of its own that keeps the base components', () => {
    const rating = { name: 'Rating', schema: z.object({ value: z.number() }).strict() }
    const catalog = extendCatalog(basicCatalog, {
      catalogId: 'https://example.com/a2ui-vue/tests/extended.json',
      components: [rating],
    })

    expect(catalog.id).toBe('https://example.com/a2ui-vue/tests/extended.json')
    expect(catalog.components.get('Rating')).toBe(rating)
    expect(catalog.components.get('Button')).toBe(basicCatalog.components.get('Button'))
  })

  it('builds a catalog that holds only what it is given', () => {
    const vueButton = defineVueComponent(ButtonApi, StubView)
    const catalog = createVueCatalog({ id: 'https://example.com/a2ui-vue/tests/vue.json', components: [vueButton] })

    expect(catalog.protocolVersion).toBe('1.0')
    expect([...catalog.components.keys()]).toEqual(['Button'])
    expect(catalog.functions.size).toBe(0)
  })
})
