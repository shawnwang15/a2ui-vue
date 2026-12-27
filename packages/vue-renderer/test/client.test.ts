import { describe, expect, it, vi } from 'vitest'
import {
  Catalog,
  NodeResolver,
  createFunctionImplementation,
  effect,
  getValue,
  setValue,
  signal,
  type ComponentNode,
  type OutboundMessageListener,
  type RendererErrorMessage,
} from '@a2ui/web_core'
import { effectScope, shallowRef } from 'vue'
import { basicCatalog } from '@a2ui/web_core/v1_0'
import { z } from 'zod'
import { extendCatalog } from '../src/catalog/extendCatalog'
import {
  A2UI_SURFACE_KEY,
  dynamicStringList,
  dynamicValue,
  sanitizeMediaUrl,
  toA2uiViewProps,
  useNodeProps,
  useSignal,
} from '../src/index'
import { HostPortalRegistry } from '../src/host/portalRegistry'
import { A2uiClient } from '../src/core/client'
import {
  isActionMessage,
  isCallAgentFunctionMessage,
  isErrorMessage,
  isRendererFunctionResponseMessage,
} from '../src/core/outbound'
import { callAgentFunction } from '../src/core/rpc'
import { resolveChildNodes } from '../src/host/childLookup'
import hello from './fixtures/hello.json'
import interactive from './fixtures/interactive.json'
import mixedCatalog from './fixtures/mixed-catalog.json'
import { child, resolveRoot, viewProps } from './helpers'

const BASIC_CATALOG_ID = 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json'

type Outbound = Parameters<OutboundMessageListener>[0]

const tick = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('A2uiClient on A2UI 1.0', () => {
  it('advertises the registered catalogs under the 1.0 namespace only', () => {
    const client = new A2uiClient()
    expect(client.getRendererCapabilities()).toEqual({
      '1.0': { supportedCatalogIds: [BASIC_CATALOG_ID] },
    })
  })

  it('applies one createSurface message that carries its components and data model', () => {
    const client = new A2uiClient()
    expect(client.processMessages(hello)).toEqual([])
    const root = resolveRoot(client)
    expect(root.type).toBe('Text')
    expect(viewProps(root).text).toBe('Hello')
  })

  it('follows updateDataModel and updateComponents, and a null value deletes the path', () => {
    const client = new A2uiClient()
    client.processMessages(hello)
    const root = resolveRoot(client)

    client.processMessages([
      { version: '1.0', updateDataModel: { surfaceId: 'main', path: '/title', value: 'Updated' } },
    ])
    expect(viewProps(root).text).toBe('Updated')

    client.processMessages([
      { version: '1.0', updateDataModel: { surfaceId: 'main', path: '/title', value: null } },
    ])
    expect(viewProps(root).text).toBeUndefined()

    client.processMessages([
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'main',
          components: [{ id: 'root', component: 'Text', text: 'Static' }],
        },
      },
    ])
    expect(viewProps(root).text).toBe('Static')
  })

  it('reports a second createSurface for the same id instead of throwing', () => {
    const client = new A2uiClient()
    const errors = client.processMessages([hello, hello])
    expect(errors).toHaveLength(1)
    expect(errors[0].error.surfaceId).toBe('main')
  })

  it('rejects a v0.9 payload', () => {
    const client = new A2uiClient()
    const errors = client.processMessages({ version: 'v0.9', createSurface: { surfaceId: 'legacy' } })
    expect(errors).toHaveLength(1)
    expect(client.getSurface('legacy')).toBeUndefined()
  })

  it('gives views function results, list templates, @index and @checks', () => {
    const client = new A2uiClient()
    expect(client.processMessages(interactive)).toEqual([])
    const root = resolveRoot(client)

    expect(viewProps(root).children).toEqual(['greeting', 'name_field', 'count_list', 'submit'])
    expect(viewProps(child(root, 'greeting')).text).toBe('Hi Ada')

    const list = viewProps(child(root, 'count_list'))
    expect(list.children).toEqual([
      { id: 'row_template', basePath: '/items/0' },
      { id: 'row_template', basePath: '/items/1' },
    ])
    const firstRow = child(child(root, 'count_list'), list.children[0])
    expect(String(viewProps(child(firstRow, 'index_text')).text)).toBe('1')
    expect(viewProps(child(firstRow, 'item_text')).text).toBe('One')

    const field = viewProps(child(root, 'name_field'))
    expect(field.isValid).toBe(false)
    expect(field.validationErrors).toEqual(['Name is required.'])
    expect(field.setValue).toBeTypeOf('function')
  })

  it('marks a component valid once its check passes', () => {
    const client = new A2uiClient()
    client.processMessages(interactive)
    const root = resolveRoot(client)

    client.processMessages([
      { version: '1.0', updateDataModel: { surfaceId: 'main', path: '/name', value: 'Ada' } },
    ])

    const field = viewProps(child(root, 'name_field'))
    expect(field.isValid).toBe(true)
    expect(field.validationErrors ?? []).toEqual([])
  })

  it('writes a bound value back through its setter', () => {
    const client = new A2uiClient()
    client.processMessages(interactive)
    const root = resolveRoot(client)

    viewProps(child(root, 'name_field')).setValue('Grace')

    expect(client.getSurface('main')!.dataModel.get('/name')).toBe('Grace')
  })

  it('sends an action to the outbound handler as a 1.0 envelope', async () => {
    const outbound: Outbound[] = []
    const client = new A2uiClient({ onOutbound: (message) => void outbound.push(message) })
    client.processMessages(interactive)
    client.processMessages([
      { version: '1.0', updateDataModel: { surfaceId: 'main', path: '/name', value: 'Ada' } },
    ])
    const submit = viewProps(child(resolveRoot(client), 'submit'))

    await submit.action()

    expect(outbound).toHaveLength(1)
    expect(isActionMessage(outbound[0])).toBe(true)
    expect(outbound[0]).toMatchObject({
      version: '1.0',
      action: { name: 'submit', surfaceId: 'main', sourceComponentId: 'submit', context: { name: 'Ada' } },
    })
  })

  it('routes a function the renderer does not implement to the agent', async () => {
    const outbound: Outbound[] = []
    const lookup = { name: 'lookup', returnType: 'string', schema: z.object({ key: z.string() }) }
    const lookupCatalogId = 'https://example.com/a2ui-vue/tests/lookup-catalog.json'
    const client = new A2uiClient({
      catalogs: [extendCatalog(basicCatalog, { catalogId: lookupCatalogId, functions: [lookup] })],
      onOutbound: (message) => void outbound.push(message),
    })
    client.processMessages({
      version: '1.0',
      createSurface: {
        surfaceId: 'main',
        catalogId: lookupCatalogId,
        components: [{ id: 'root', component: 'Text', text: { '@call': 'lookup', args: { key: 'a' } } }],
      },
    })
    const root = resolveRoot(client)
    await tick()

    const call = outbound.find(isCallAgentFunctionMessage)
    expect(call?.callAgentFunction.callFunction).toMatchObject({ '@call': 'lookup', args: { key: 'a' } })

    client.processMessages({
      version: '1.0',
      agentFunctionResponse: {
        functionCallId: call!.callAgentFunction.functionCallId,
        value: 'From agent',
      },
    })
    await tick()
    expect(viewProps(root).text).toBe('From agent')
  })

  it('resolves a component from a second catalog by @catalogId', () => {
    const extra = new Catalog('https://example.com/a2ui-vue/tests/extra-catalog.json', '1.0', [
      { name: 'Badge', schema: z.object({ text: z.string() }).strict() },
    ])
    const client = new A2uiClient({ catalogs: [basicCatalog, extra] })
    expect(client.processMessages(mixedCatalog)).toEqual([])

    const badge = child(resolveRoot(client), 'badge') as ComponentNode
    expect(badge.type).toBe('Badge')
    expect(viewProps(badge).text).toBe('NEW')
  })

  it('gives each reference to a repeated child its own node', () => {
    const client = new A2uiClient()
    client.processMessages({
      version: '1.0',
      createSurface: {
        surfaceId: 'main',
        catalogId: BASIC_CATALOG_ID,
        components: [
          { id: 'root', component: 'Column', children: ['rule', 'body', 'rule'] },
          { id: 'rule', component: 'Divider' },
          { id: 'body', component: 'Text', text: 'Body' },
        ],
      },
    })
    const root = resolveRoot(client)

    const nodes = resolveChildNodes(root, viewProps(root).children)

    expect(nodes.map((node) => node.componentId)).toEqual(['rule', 'body', 'rule'])
    expect(new Set(nodes.map((node) => node.id)).size).toBe(3)
  })

  it('advertises its catalogs inline when asked to', () => {
    const client = new A2uiClient()

    const capabilities = client.getRendererMetadata({ includeInlineCatalogs: true }).a2uiRendererCapabilities['1.0']

    expect(capabilities?.supportedCatalogIds).toEqual([BASIC_CATALOG_ID])
    expect(capabilities?.inlineCatalogs).toMatchObject([{ catalogId: BASIC_CATALOG_ID, protocolVersion: '1.0' }])
  })
})

describe('A2uiClient accepts A2UI 1.0 messages only', () => {
  const deep = (levels: number): unknown => (levels === 0 ? 'leaf' : { next: deep(levels - 1) })

  it('rejects a message without a version instead of handing it to the 0.8 adapter', () => {
    const client = new A2uiClient()
    client.processMessages(hello)

    const errors = client.processMessages({ deleteSurface: { surfaceId: 'main' } } as never)

    expect(errors).toMatchObject([{ version: '1.0', error: { code: 'VALIDATION_FAILED' } }])
    expect(client.getSurface('main')).toBeDefined()
  })

  it('rejects a v0.9 message aimed at a 1.0 surface', () => {
    const client = new A2uiClient()
    client.processMessages(hello)

    const errors = client.processMessages([
      { version: 'v0.9', updateDataModel: { surfaceId: 'main', path: '/title', value: 'Hijacked' } },
      { version: 'v0.9', deleteSurface: { surfaceId: 'main' } },
    ] as never)

    expect(errors).toHaveLength(2)
    expect(client.getSurface('main')!.dataModel.get('/title')).toBe('Hello')
  })

  it('rejects nesting deeper than 50 levels', () => {
    const client = new A2uiClient()
    client.processMessages(hello)

    const errors = client.processMessages({
      version: '1.0',
      updateDataModel: { surfaceId: 'main', path: '/deep', value: deep(60) },
    })

    expect(errors).toMatchObject([{ error: { code: 'RECURSION_LIMIT_EXCEEDED', surfaceId: 'main' } }])
    expect(client.getSurface('main')!.dataModel.get('/deep')).toBeUndefined()
  })

  it('keeps accepting a stream that sends a parent before its children', () => {
    const client = new A2uiClient()

    expect(
      client.processMessages([
        { version: '1.0', createSurface: { surfaceId: 'main', catalogId: BASIC_CATALOG_ID } },
        {
          version: '1.0',
          updateComponents: { surfaceId: 'main', components: [{ id: 'root', component: 'Column', children: ['later'] }] },
        },
        {
          version: '1.0',
          updateComponents: { surfaceId: 'main', components: [{ id: 'later', component: 'Text', text: 'Hi' }] },
        },
      ]),
    ).toEqual([])
    expect(viewProps(child(resolveRoot(client), 'later')).text).toBe('Hi')
  })

  it('ignores a createSurface theme by default and rejects it when strict', () => {
    const themed = {
      version: '1.0' as const,
      createSurface: { surfaceId: 'main', catalogId: BASIC_CATALOG_ID, theme: { primaryColor: '#ff0000' } },
    }

    expect(new A2uiClient().processMessages(themed as never)).toEqual([])
    expect(new A2uiClient({ validation: 'strict' }).processMessages(themed as never)).toMatchObject([
      { error: { code: 'VALIDATION_FAILED' } },
    ])
  })
})

describe('A2uiClient error reporting', () => {
  function track(options: ConstructorParameters<typeof A2uiClient>[0] = {}) {
    const outbound: Outbound[] = []
    const reported: RendererErrorMessage[] = []
    const client = new A2uiClient({
      onOutbound: (message) => void outbound.push(message),
      onError: (error) => void reported.push(error),
      ...options,
    })
    return { client, reported, errors: () => outbound.filter(isErrorMessage) }
  }

  it('reports a failure that a binding raises while the messages are applied', () => {
    const { client, reported, errors } = track()
    // Resolve as A2uiSurface does, so the tree is built while the messages are applied.
    client.onSurfaceCreated((surface) => {
      const resolver = new NodeResolver(surface, surface.defaultCatalog)
      effect(() => void getValue(resolver.rootNode))
    })

    const rejected = client.processMessages({
      version: '1.0',
      createSurface: {
        surfaceId: 'main',
        catalogId: BASIC_CATALOG_ID,
        components: [
          { id: 'root', component: 'Column', children: ['chart'] },
          { id: 'chart', component: 'Sparkline' },
        ],
      },
    })

    expect(rejected).toEqual([])
    expect(errors()).toEqual([
      { version: '1.0', error: { code: 'UNKNOWN_COMPONENT_TYPE', surfaceId: 'main', message: expect.any(String) } },
    ])
    expect(reported).toEqual(errors())
  })

  it('rejects a component that references itself', () => {
    const { client, errors } = track()

    const rejected = client.processMessages({
      version: '1.0',
      createSurface: {
        surfaceId: 'main',
        catalogId: BASIC_CATALOG_ID,
        components: [{ id: 'root', component: 'Column', children: ['root'] }],
      },
    })

    expect(rejected).toMatchObject([{ error: { code: 'RECURSION_LIMIT_EXCEEDED', surfaceId: 'main' } }])
    expect(errors()).toHaveLength(1)
  })

  it('reports an action that cannot be resolved', async () => {
    const { client, errors } = track()
    client.processMessages(hello)

    await client.getSurface('main')!.dispatchAction(Promise.reject(new Error('boom')), 'root')

    expect(errors()).toEqual([
      { version: '1.0', error: { code: 'INVALID_ACTION', surfaceId: 'main', message: expect.stringContaining('boom') } },
    ])
  })

  it('reports a rejected message once', () => {
    const { client, reported, errors } = track()

    client.processMessages({
      version: '1.0',
      updateComponents: { surfaceId: 'missing', components: [{ id: 'root', component: 'Text', text: 'x' }] },
    })

    expect(errors()).toMatchObject([{ error: { code: 'INTEGRITY_ERROR', surfaceId: 'missing' } }])
    expect(reported).toHaveLength(1)
  })

  it('does not swallow a runtime error on surface A when surface B has a rejected error with the same code and message', () => {
    const { client, errors } = track()
    client.processMessages(hello)
    // Raise a runtime error on surface 'main' with identical code/message while another surface is rejected.
    client.onSurfaceCreated((surface) => {
      if (surface.id === 'other') {
        client.getSurface('main')!.dispatchError({
          code: 'INTEGRITY_ERROR',
          message: 'Surface not found for message: missing',
          surfaceId: 'main',
        })
      }
    })

    client.processMessages([
      { version: '1.0', createSurface: { surfaceId: 'other', catalogId: BASIC_CATALOG_ID } },
      {
        version: '1.0',
        updateComponents: { surfaceId: 'missing', components: [{ id: 'root', component: 'Text', text: 'x' }] },
      },
    ])

    expect(errors()).toEqual([
      { version: '1.0', error: { code: 'INTEGRITY_ERROR', surfaceId: 'missing', message: 'Surface not found for message: missing' } },
      { version: '1.0', error: { code: 'INTEGRITY_ERROR', surfaceId: 'main', message: 'Surface not found for message: missing' } },
    ])
  })

  it('normalizes JSON Pointer paths, prioritizes functionCallId on validation errors, and ignores errors after dispose', () => {
    const { client, reported, errors } = track()
    client.processMessages(hello)
    const surface = client.getSurface('main')!

    surface.dispatchError({ code: 'VALIDATION_FAILED', message: 'Empty path', surfaceId: 'main', path: '' })
    surface.dispatchError({
      code: 'VALIDATION_FAILED',
      message: 'Bracket path',
      surfaceId: 'main',
      path: 'components[0].text',
    })
    surface.dispatchError({
      code: 'VALIDATION_FAILED',
      message: 'Bad RPC call',
      surfaceId: 'main',
      functionCallId: 'call-99',
    })

    expect(errors()).toEqual([
      { version: '1.0', error: { code: 'VALIDATION_FAILED', surfaceId: 'main', path: '/', message: 'Empty path' } },
      {
        version: '1.0',
        error: { code: 'VALIDATION_FAILED', surfaceId: 'main', path: '/components/0/text', message: 'Bracket path' },
      },
      { version: '1.0', error: { code: 'INVALID_FUNCTION_CALL', functionCallId: 'call-99', message: 'Bad RPC call' } },
    ])

    const countBeforeDispose = reported.length
    client.dispose()
    surface.dispatchError({ code: 'EXPRESSION_ERROR', message: 'Late error', surfaceId: 'main' })
    expect(reported).toHaveLength(countBeforeDispose)
  })

  it('forwards non-fatal surface warnings through onWarning and unsubscribes on delete', () => {
    const warnings: unknown[] = []
    const client = new A2uiClient({ onWarning: (warning) => void warnings.push(warning) })
    client.processMessages(hello)
    const surface = client.getSurface('main')!
    surface.dispatchWarning({ code: 'MISSING_DATA_BINDING', path: '/absent', message: 'Missing /absent', surfaceId: 'main' })
    expect(warnings).toEqual([
      { code: 'MISSING_DATA_BINDING', path: '/absent', message: 'Missing /absent', surfaceId: 'main' },
    ])

    client.processMessages({ version: '1.0', deleteSurface: { surfaceId: 'main' } })
    surface.dispatchWarning({ code: 'MISSING_DATA_BINDING', path: '/after', message: 'After delete', surfaceId: 'main' })
    expect(warnings).toHaveLength(1)
  })

  it('re-exports A2UI 1.0 authoring helpers and surface key from package entry', () => {
    expect(typeof A2UI_SURFACE_KEY).toBe('symbol')
    expect(typeof dynamicValue).toBe('function')
    expect(typeof dynamicStringList).toBe('function')
    expect(sanitizeMediaUrl('https://example.com/a.png')).toBe('https://example.com/a.png')
    expect(sanitizeMediaUrl('javascript:alert(1)')).toBeUndefined()
  })
})

describe('A2uiClient addCatalog', () => {
  const extraId = 'https://example.com/a2ui-vue/tests/late-catalog.json'
  const extra = new Catalog(extraId, '1.0', [{ name: 'Badge', schema: z.object({ text: z.string() }).strict() }])

  it('makes the catalog available to surfaces that already exist', () => {
    const client = new A2uiClient()
    client.processMessages(hello)

    client.addCatalog(extra)

    expect(client.getRendererCapabilities()['1.0']?.supportedCatalogIds).toEqual([BASIC_CATALOG_ID, extraId])
    expect(
      client.processMessages({
        version: '1.0',
        updateComponents: {
          surfaceId: 'main',
          components: [{ id: 'root', component: 'Badge', '@catalogId': extraId, text: 'NEW' }],
        },
      }),
    ).toEqual([])
    expect(resolveRoot(client).type).toBe('Badge')
  })

  it('refuses a catalog for another protocol version', () => {
    const client = new A2uiClient()

    expect(() => client.addCatalog(new Catalog('https://example.com/a2ui-vue/tests/old.json', '0.9', []))).toThrow(/0\.9/)
  })
})

describe('callAgentFunction', () => {
  const AGENT_CATALOG_ID = 'https://example.com/a2ui-vue/tests/agent-catalog.json'
  const quote = { name: 'quote', returnType: 'number', schema: z.object({ symbol: z.string(), currency: z.string().default('USD') }) }
  const notify = { name: 'notify', returnType: 'void', schema: z.object({}), allowedCallers: 'agentOnly' as const }

  function setup() {
    const outbound: Outbound[] = []
    const client = new A2uiClient({
      catalogs: [basicCatalog, extendCatalog(basicCatalog, { catalogId: AGENT_CATALOG_ID, functions: [quote, notify] })],
      onOutbound: (message) => void outbound.push(message),
    })
    client.processMessages(hello)
    return { client, sent: () => outbound.filter(isCallAgentFunctionMessage) }
  }

  it('names the catalog the call resolves to, the surface default when the call names none', async () => {
    const { client, sent } = setup()

    const result = callAgentFunction<number>(client, 'main', { '@call': 'fetchPrice', args: { symbol: 'A2UI' } })
    await tick()

    const [call] = sent()
    expect(call.callAgentFunction).toMatchObject({
      surfaceId: 'main',
      callFunction: { '@call': 'fetchPrice', catalogId: BASIC_CATALOG_ID, args: { symbol: 'A2UI' } },
    })
    client.processMessages({
      version: '1.0',
      agentFunctionResponse: { functionCallId: call.callAgentFunction.functionCallId, value: 128.5 },
    })
    await expect(result).resolves.toBe(128.5)
  })

  it('validates the arguments of a declared function and applies its defaults', async () => {
    const { client, sent } = setup()

    void callAgentFunction(client, 'main', { '@call': 'quote', catalogId: AGENT_CATALOG_ID, args: { symbol: 'A2UI' } })
    await tick()
    expect(sent()[0].callAgentFunction.callFunction).toEqual({
      '@call': 'quote',
      catalogId: AGENT_CATALOG_ID,
      args: { symbol: 'A2UI', currency: 'USD' },
    })

    await expect(
      callAgentFunction(client, 'main', { '@call': 'quote', catalogId: AGENT_CATALOG_ID, args: { symbol: 1 } }),
    ).rejects.toThrow(/Validation failed for function 'quote'/)
  })

  it.each([
    ['a system function', { '@call': '@index' }, /system functions/],
    ['a non-UAX #31 function name', { '@call': 'fetch-price' }, /UAX #31/],
    ['a function the renderer implements', { '@call': 'formatString', args: { value: 'x' } }, /implements it/],
    ['an agentOnly function', { '@call': 'notify', catalogId: AGENT_CATALOG_ID }, /agentOnly/],
    ['a catalog the surface does not have', { '@call': 'quote', catalogId: 'https://example.com/none.json' }, /none\.json/],
  ])('sends nothing for %s', async (_label, call, error) => {
    const { client, sent } = setup()

    await expect(callAgentFunction(client, 'main', call as never)).rejects.toThrow(error)
    await expect(callAgentFunction(client, 'missing', { '@call': 'fetchPrice' })).rejects.toThrow(/missing/)
    expect(sent()).toEqual([])
  })

  it('enforces strict mode, requiresUserActivation, and JSON-representable arguments', async () => {
    const outbound: Outbound[] = []
    const userActivated = {
      name: 'openPicker',
      returnType: 'void',
      schema: z.object({}),
      requiresUserActivation: true,
    }
    const strictCatalog = extendCatalog(basicCatalog, {
      catalogId: AGENT_CATALOG_ID,
      functions: [quote, userActivated],
    })
    const strictClient = new A2uiClient({
      catalogs: [basicCatalog, strictCatalog],
      validation: 'strict',
      onOutbound: (message) => void outbound.push(message),
    })
    strictClient.processMessages(hello)

    await expect(
      callAgentFunction(strictClient, 'main', { '@call': 'undeclaredFn', catalogId: AGENT_CATALOG_ID }),
    ).rejects.toThrow(/not declared/)
    await expect(
      callAgentFunction(strictClient, 'main', { '@call': 'openPicker', catalogId: AGENT_CATALOG_ID }),
    ).rejects.toThrow(/user activation/)

    const { client, sent } = setup()
    const circular: Record<string, unknown> = {}
    circular.self = circular
    await expect(callAgentFunction(client, 'main', { '@call': 'fetchPrice', args: { n: Number.NaN } })).rejects.toThrow(
      /finite number/,
    )
    await expect(
      callAgentFunction(client, 'main', { '@call': 'fetchPrice', args: { when: new Date() } }),
    ).rejects.toThrow(/JSON/)
    await expect(
      callAgentFunction(client, 'main', { '@call': 'fetchPrice', args: { list: [1, undefined] } }),
    ).rejects.toThrow(/JSON/)
    await expect(
      callAgentFunction(client, 'main', { '@call': 'fetchPrice', args: { loop: circular } }),
    ).rejects.toThrow(/circular/)
    expect(outbound).toEqual([])
    expect(sent()).toEqual([])
  })
})

describe('A2uiClient callRendererFunction', () => {
  const RPC_CATALOG_ID = 'https://example.com/a2ui-vue/tests/rpc-catalog.json'
  const shout = createFunctionImplementation(
    { name: 'shout', returnType: 'string', schema: z.object({ text: z.string() }), allowedCallers: 'rendererOrAgent' },
    (args) => args.text.toUpperCase(),
  )
  const stall = createFunctionImplementation(
    { name: 'stall', returnType: 'string', schema: z.object({}), allowedCallers: 'rendererOrAgent' },
    () => new Promise<string>(() => {}),
  )
  const catalogs = [basicCatalog, extendCatalog(basicCatalog, { catalogId: RPC_CATALOG_ID, functions: [shout, stall] })]
  const call = (functionCallId: string, name: string, args: Record<string, unknown> = {}) => ({
    version: '1.0' as const,
    callRendererFunction: { surfaceId: 'main', functionCallId, callFunction: { '@call': name, catalogId: RPC_CATALOG_ID, args } },
  })
  const setTitle = (value: string) => ({
    version: '1.0' as const,
    updateDataModel: { surfaceId: 'main', path: '/title', value },
  })

  it('answers once, through onOutbound', async () => {
    const outbound: Outbound[] = []
    const client = new A2uiClient({ catalogs, onOutbound: (message) => void outbound.push(message) })
    client.processMessages(hello)

    expect(client.processMessages(call('call-1', 'shout', { text: { '@path': '/title' } }))).toEqual([])
    await tick()

    const responses = outbound.filter(isRendererFunctionResponseMessage)
    expect(responses).toHaveLength(1)
    expect(responses[0]).toMatchObject({
      version: '1.0',
      rendererFunctionResponse: { functionCallId: 'call-1', value: 'HELLO' },
    })
  })

  it('sees the data model changes that come before it in the same batch', async () => {
    const outbound: Outbound[] = []
    const client = new A2uiClient({ catalogs, onOutbound: (message) => void outbound.push(message) })
    client.processMessages(hello)

    client.processMessages([setTitle('Bye'), call('call-2', 'shout', { text: { '@path': '/title' } })])
    await tick()

    expect(outbound.find(isRendererFunctionResponseMessage)).toMatchObject({
      rendererFunctionResponse: { functionCallId: 'call-2', value: 'BYE' },
    })
  })

  it('does not hold up the messages after it', () => {
    const client = new A2uiClient({ catalogs, onOutbound: () => {} })
    client.processMessages(hello)

    expect(client.processMessages([call('call-3', 'stall'), setTitle('After')])).toEqual([])

    expect(client.getSurface('main')!.dataModel.get('/title')).toBe('After')
  })

  it('awaits callRendererFunction responses through processMessagesAsync and reports rejected messages once', async () => {
    const outbound: Outbound[] = []
    const reported: RendererErrorMessage[] = []
    const client = new A2uiClient({
      catalogs,
      onOutbound: (message) => void outbound.push(message),
      onError: (error) => void reported.push(error),
    })
    client.processMessages(hello)

    const responses = await client.processMessagesAsync([
      setTitle('Async'),
      call('call-async', 'shout', { text: { '@path': '/title' } }),
    ])
    expect(responses).toEqual([
      { version: '1.0', rendererFunctionResponse: { functionCallId: 'call-async', value: 'ASYNC' } },
    ])

    await client.processMessagesAsync({
      version: '1.0',
      updateComponents: { surfaceId: 'missing', components: [{ id: 'root', component: 'Text', text: 'x' }] },
    })
    await tick()
    expect(reported).toHaveLength(1)
    expect(outbound.filter(isErrorMessage)).toHaveLength(1)
  })

  it('warns once when there is no onOutbound to carry the response', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      const client = new A2uiClient({ catalogs })
      client.processMessages(hello)
      expect(warn).not.toHaveBeenCalled()

      client.processMessages({ messages: [call('call-4', 'shout', { text: 'a' })] })
      client.processMessages([call('call-5', 'shout', { text: 'b' })])

      expect(warn).toHaveBeenCalledTimes(1)
      expect(warn.mock.calls[0][0]).toContain('onOutbound')
    } finally {
      warn.mockRestore()
    }
  })
})

describe('A2uiClient renderer data model', () => {
  const surface = (surfaceId: string, sendDataModel: boolean, dataModel: Record<string, unknown>) => ({
    version: '1.0' as const,
    createSurface: {
      surfaceId,
      catalogId: BASIC_CATALOG_ID,
      sendDataModel,
      components: [{ id: 'root', component: 'Text', text: { '@path': '/name' } }],
      dataModel,
    },
  })

  it('sends nothing but capabilities while no surface asks for its data model', () => {
    const client = new A2uiClient()
    client.processMessages([hello, surface('quiet', false, { name: 'Ada' })])

    expect(client.getRendererDataModel()).toBeUndefined()
    expect(client.getRendererMetadata()).toEqual({
      a2uiRendererCapabilities: { '1.0': { supportedCatalogIds: [BASIC_CATALOG_ID] } },
    })
  })

  it('reports each sendDataModel surface under the 1.0 version, including values the user typed', () => {
    const client = new A2uiClient()
    client.processMessages([surface('form', true, { name: 'Ada' }), surface('quiet', false, { name: 'Bob' })])
    client.processMessages(interactive)
    client.processMessages([
      { version: '1.0', updateDataModel: { surfaceId: 'form', path: '/email', value: 'ada@example.com' } },
    ])

    expect(client.getRendererMetadata()).toEqual({
      a2uiRendererCapabilities: { '1.0': { supportedCatalogIds: [BASIC_CATALOG_ID] } },
      a2uiRendererDataModel: {
        version: '1.0',
        surfaces: { form: { name: 'Ada', email: 'ada@example.com' } },
      },
    })
  })

  it('picks up a two-way binding write', () => {
    const client = new A2uiClient()
    const [create] = interactive
    client.processMessages({ ...create, createSurface: { ...create.createSurface, sendDataModel: true } })

    viewProps(child(resolveRoot(client), 'name_field')).setValue('Grace')

    expect(client.getRendererDataModel()?.surfaces.main).toMatchObject({ name: 'Grace' })
  })

  it('keeps to the surfaces of the receiving agent and forgets deleted ones', () => {
    const client = new A2uiClient()
    client.processMessages([surface('mine', true, { name: 'Ada' }), surface('theirs', true, { name: 'Bob' })])

    expect(client.getRendererDataModel({ surfaceIds: ['mine'] })).toEqual({
      version: '1.0',
      surfaces: { mine: { name: 'Ada' } },
    })
    expect(client.getRendererDataModel({ surfaceIds: [] })).toBeUndefined()

    client.processMessages({ version: '1.0', deleteSurface: { surfaceId: 'theirs' } })
    expect(Object.keys(client.getRendererDataModel()!.surfaces)).toEqual(['mine'])
  })

  it('returns a snapshot that later edits do not change', () => {
    const client = new A2uiClient()
    client.processMessages(surface('form', true, { name: 'Ada' }))
    const snapshot = client.getRendererDataModel()

    client.processMessages([{ version: '1.0', updateDataModel: { surfaceId: 'form', path: '/name', value: 'Grace' } }])

    expect(snapshot?.surfaces.form).toEqual({ name: 'Ada' })
    expect(client.getRendererDataModel()?.surfaces.form).toEqual({ name: 'Grace' })
  })

  it('supports deleteSurface and clearSurfaces on A2uiClient', () => {
    const client = new A2uiClient()
    client.processMessages([surface('a', false, {}), surface('b', false, {}), surface('c', false, {})])
    expect([...client.getSurfaces().keys()]).toEqual(['a', 'b', 'c'])

    client.deleteSurface('b')
    expect([...client.getSurfaces().keys()]).toEqual(['a', 'c'])

    client.clearSurfaces()
    expect(client.getSurfaces().size).toBe(0)
  })
})

describe('Vue 3 reactivity helpers and HostPortalRegistry cleanup', () => {
  it('supports MaybeRefOrGetter in useSignal and useNodeProps and shares a single no-op setter', () => {
    const first = signal('one')
    const second = signal('two')
    const active = shallowRef(first)

    const scope = effectScope()
    const mirrored = scope.run(() => useSignal(() => active.value))!
    expect(mirrored.value).toBe('one')

    setValue(first, 'one-updated')
    expect(mirrored.value).toBe('one-updated')

    active.value = second
    expect(mirrored.value).toBe('two')

    // Previous signal is no longer tracked once swapped.
    setValue(first, 'stale')
    expect(mirrored.value).toBe('two')

    setValue(second, 'two-updated')
    expect(mirrored.value).toBe('two-updated')

    const client = new A2uiClient()
    client.processMessages([
      hello,
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'other',
          catalogId: BASIC_CATALOG_ID,
          components: [{ id: 'root', component: 'Text', text: 'Static' }],
        },
      },
    ])
    const rootA = resolveRoot(client, 'main')
    const rootB = resolveRoot(client, 'other')
    const currentNode = shallowRef<ComponentNode>(rootA)
    const bound = scope.run(() => useNodeProps(currentNode))!
    expect(bound.value.text).toBe('Hello')

    currentNode.value = rootB
    expect(bound.value.text).toBe('Static')

    const snap1 = toA2uiViewProps(rootB, getValue(rootB.props))
    const snap2 = toA2uiViewProps(rootB, getValue(rootB.props))
    expect(snap1.setText).toBe(snap2.setText)

    scope.stop()
  })

  it('evicts empty owner entries from HostPortalRegistry.listeners on unsubscribe', () => {
    const registry = new HostPortalRegistry()
    const owner = {}
    const unsub1 = registry.subscribe(owner, () => {})
    const unsub2 = registry.subscribe(owner, () => {})
    const listenersMap = (registry as unknown as { listeners: Map<object | null, Set<() => void>> }).listeners

    expect(listenersMap.has(owner)).toBe(true)
    unsub1()
    expect(listenersMap.has(owner)).toBe(true)
    unsub2()
    expect(listenersMap.has(owner)).toBe(false)
  })
})
