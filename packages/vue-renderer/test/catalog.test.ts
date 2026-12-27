import { describe, expect, it } from 'vitest'
import { isReactive, reactive, type Component } from 'vue'
import { basicCatalog, ButtonApi, TextApi } from '@a2ui/web_core/v1_0'
import { z } from 'zod'
import {
  basicCatalog as exportedBasicCatalog,
  createVueCatalog,
  defineVueComponent,
  extendCatalog,
  isVueComponentImplementation,
  themeToStyle,
} from '../src/index'
import viteConfig from '../vite.config'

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

  it('reuses tag and host constructor across repeated definitions and marks the Vue component raw', () => {
    const first = defineVueComponent(TextApi, StubView)
    const reloaded = defineVueComponent(TextApi, { render: () => null })
    const custom = defineVueComponent(TextApi, StubView, { tagName: 'a2ui-vue-heading', hostDisplay: 'flex' })

    expect(first.tagName).toBe('a2ui-vue-text')
    expect(reloaded.tagName).toBe(first.tagName)
    expect(reloaded.element).toBe(first.element)
    expect(first.hostDisplay).toBe('block')
    expect(custom.tagName).toBe('a2ui-vue-heading')
    expect(custom.element).not.toBe(first.element)
    expect(custom.hostDisplay).toBe('flex')
    expect(isReactive(reactive({ c: first.component }).c)).toBe(false)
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

  it('declares agent-side functions and writes the catalog document fields', () => {
    const fetchPrice = { name: 'fetchPrice', returnType: 'number', schema: z.object({ symbol: z.string() }) }
    const catalog = createVueCatalog({
      id: 'https://example.com/a2ui-vue/tests/documented.json',
      functions: [fetchPrice],
      title: 'Quotes',
      description: 'Market data widgets.',
      instructions: 'Prefer short labels.',
      metadata: { extensions: { com_example_theme: { density: 'compact' } } },
    })

    expect(catalog.functions.get('fetchPrice')).toBe(fetchPrice)
    expect(catalog.toJson()).toMatchObject({
      catalogId: 'https://example.com/a2ui-vue/tests/documented.json',
      title: 'Quotes',
      description: 'Market data widgets.',
      instructions: 'Prefer short labels.',
      metadata: { extensions: { com_example_theme: { density: 'compact' } } },
      functions: { fetchPrice: expect.any(Object) },
    })
  })

  it('re-exports the exact same basicCatalog instance and externalizes every @a2ui/web_core subpath', () => {
    expect(exportedBasicCatalog).toBe(basicCatalog)
    const external = viteConfig.build?.rolldownOptions?.external
    const matchers = Array.isArray(external) ? external : []
    const matches = (id: string) =>
      matchers.some((entry) => (typeof entry === 'string' ? entry === id : entry instanceof RegExp ? entry.test(id) : false))
    expect(matches('@a2ui/web_core')).toBe(true)
    expect(matches('@a2ui/web_core/v1_0')).toBe(true)
    expect(matches('@a2ui/web_core/catalogs/basic/v1')).toBe(true)
    expect(matches('@a2ui/web_core/universal/host')).toBe(true)
  })

  it('rejects non-UAX #31 extension keys in catalog metadata', () => {
    expect(() =>
      createVueCatalog({
        id: 'https://example.com/a2ui-vue/tests/bad-meta.json',
        metadata: { extensions: { 'bad-key': true } },
      }),
    ).toThrow(/UAX|identifier|extension/i)

    expect(() =>
      extendCatalog(basicCatalog, {
        catalogId: 'https://example.com/a2ui-vue/tests/bad-derived-meta.json',
        metadata: { extensions: { 'bad-key': true } },
      }),
    ).toThrow(/UAX|identifier|extension/i)
  })

  it('compares allowedParents and allowedChildren as sets and supports derived document fields', () => {
    const baseItem = {
      name: 'Item',
      schema: z.object({ label: z.string() }).strict(),
      allowedParents: ['Row', 'Column'],
      allowedChildren: ['Text', 'Icon'],
    }
    const base = createVueCatalog({ id: 'https://example.com/a2ui-vue/tests/base.json', components: [baseItem] })
    const reordered = defineVueComponent(
      { ...baseItem, allowedParents: ['Column', 'Row'], allowedChildren: ['Icon', 'Text'] },
      StubView,
    )
    expect(extendCatalog(base, { components: [reordered] }).components.get('Item')).toBe(reordered)

    expect(() => extendCatalog(base, { title: 'Cannot change under base id' })).toThrow(/title/)

    const derived = extendCatalog(basicCatalog, {
      catalogId: 'https://example.com/a2ui-vue/tests/derived-doc.json',
      title: 'Derived',
      description: 'Extended basic catalog.',
      instructions: 'Use concise labels.',
      metadata: { extensions: { com_example_ext: { version: 1 } } },
    })
    expect(derived.toJson()).toMatchObject({
      catalogId: 'https://example.com/a2ui-vue/tests/derived-doc.json',
      title: 'Derived',
      description: 'Extended basic catalog.',
      instructions: 'Use concise labels.',
      metadata: { extensions: { com_example_ext: { version: 1 } } },
    })
  })

  it('validates primaryColor and sets explicit colorScheme in themeToStyle', () => {
    expect(themeToStyle({ mode: 'system', primaryColor: '#0ea5e9' })).toMatchObject({
      colorScheme: 'light dark',
      '--a2ui-color-primary': '#0ea5e9',
    })
    expect(themeToStyle({ mode: 'dark' }).colorScheme).toBe('dark')
    expect(themeToStyle({ mode: 'light' }).colorScheme).toBe('light')
    const invalid = themeToStyle({ mode: 'light', primaryColor: 'not-a-color; background: red' })
    expect(invalid['--a2ui-color-primary' as keyof typeof invalid]).toBeUndefined()
  })
})
