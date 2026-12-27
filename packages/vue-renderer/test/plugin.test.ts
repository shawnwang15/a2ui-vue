// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h } from 'vue'
import type { MarkdownRenderer, OutboundMessageListener } from '@a2ui/web_core'
import { getMarkdownRenderer, setMarkdownRenderer } from '@a2ui/web_core/universal/host'
import { A2uiClient, createA2ui, installMarkdown, renderMarkdown, useA2ui, type A2uiContext } from '../src/index'
import interactive from './fixtures/interactive.json'
import { child, resolveRoot, viewProps } from './helpers'

type Outbound = Parameters<OutboundMessageListener>[0]

let app: ReturnType<typeof createApp> | undefined

afterEach(() => {
  app?.unmount()
  app = undefined
  document.body.innerHTML = ''
})

function mount(plugin: ReturnType<typeof createA2ui>): A2uiContext {
  let context!: A2uiContext
  app = createApp({
    setup() {
      context = useA2ui()
      return () => h('main')
    },
  })
  app.use(plugin)
  app.mount(document.body.appendChild(document.createElement('div')))
  return context
}

describe('createA2ui with a shared client', () => {
  it.each(['onOutbound', 'catalogs', 'onError', 'onWarning', 'validation'] as const)(
    'rejects %s next to a client',
    (key) => {
      const value = {
        catalogs: [],
        validation: 'strict',
        onOutbound: () => {},
        onError: () => {},
        onWarning: () => {},
      }[key]
      const options = { client: new A2uiClient(), [key]: value }
      app = createApp({ render: () => null })
      expect(() => app!.use(createA2ui(options as never))).toThrow(new RegExp(key))
    },
  )

  it('does not accept client options next to a client in its types', () => {
    // @ts-expect-error client and onOutbound are mutually exclusive
    createA2ui({ client: new A2uiClient(), onOutbound: () => {} })
  })

  it('provides the shared client and sends its actions through its own outbound handler', async () => {
    const outbound: Outbound[] = []
    const client = new A2uiClient({ onOutbound: (message) => void outbound.push(message) })

    expect(mount(createA2ui({ client })).client).toBe(client)

    client.processMessages(interactive)
    client.processMessages([{ version: '1.0', updateDataModel: { surfaceId: 'main', path: '/name', value: 'Ada' } }])
    await viewProps(child(resolveRoot(client), 'submit')).action()

    expect(outbound).toHaveLength(1)
    expect(outbound[0]).toMatchObject({ version: '1.0', action: { name: 'submit', surfaceId: 'main' } })
  })

  it('leaves the shared client alive when the application unmounts', () => {
    const client = new A2uiClient()
    mount(createA2ui({ client }))
    app!.unmount()
    app = undefined

    expect(client.processMessages(interactive)).toEqual([])
    expect(client.getSurface('main')).toBeDefined()
  })
})

describe('createA2ui Markdown', () => {
  afterEach(() => installMarkdown())

  it('keeps a renderer the host registered, and replaces it only when given one', () => {
    const hostRenderer: MarkdownRenderer = async () => '<p>host</p>'
    const pluginRenderer: MarkdownRenderer = async () => '<p>plugin</p>'
    installMarkdown(hostRenderer)

    mount(createA2ui())
    expect(getMarkdownRenderer()).toBe(hostRenderer)
    app!.unmount()

    mount(createA2ui({ markdown: pluginRenderer }))
    expect(getMarkdownRenderer()).toBe(pluginRenderer)
  })

  it('installs @a2ui/markdown-it when no renderer is registered', () => {
    setMarkdownRenderer()

    mount(createA2ui())

    expect(getMarkdownRenderer()).toBe(renderMarkdown)
  })
})
