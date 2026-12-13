import { describe, expect, it, vi } from 'vitest'
import { Catalog, createFunctionImplementation, type ComponentNode, type OutboundMessageListener } from '@a2ui/web_core'
import { basicCatalog } from '@a2ui/web_core/v1_0'
import { z } from 'zod'
import { extendCatalog } from '../src/catalog/extendCatalog'
import { A2uiClient } from '../src/core/client'
import { isActionMessage, isCallAgentFunctionMessage, isRendererFunctionResponseMessage } from '../src/core/outbound'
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
      catalogs: [extendCatalog(basicCatalog, { catalogId: lookupCatalogId, functions: [lookup as never] })],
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
})
