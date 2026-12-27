// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, onMounted, ref, shallowRef, watch } from 'vue'
import type { Catalog, ComponentNode, OutboundMessageListener } from '@a2ui/web_core'
import { A2UI_ELEMENT_CONNECTED_EVENT, type A2uiWebComponentElement } from '@a2ui/web_core/universal/host'
import { basicCatalog, ButtonApi, ColumnApi, TextApi } from '@a2ui/web_core/v1_0'
import {
  A2uiChild,
  A2uiClient,
  A2uiSurface,
  createA2ui,
  defineVueComponent,
  extendCatalog,
  useA2ui,
  useA2uiComponent,
  type A2uiContext,
} from '../src/index'
import directVueAccessibility from './fixtures/direct-vue-accessibility.json'
import hostedVueAccessibility from './fixtures/hosted-vue-accessibility.json'
import nestedVueButton from './fixtures/nested-vue-button.json'

type Outbound = Parameters<OutboundMessageListener>[0]

/** Lets Lit commit its render and Vue commit the teleport that follows. */
async function settle() {
  for (let i = 0; i < 4; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0))
    await nextTick()
  }
}

let app: ReturnType<typeof createApp> | undefined

afterEach(() => {
  app?.unmount()
  app = undefined
  document.body.innerHTML = ''
})

function mount(catalogs: readonly Catalog[]) {
  const outbound: Outbound[] = []
  let context!: A2uiContext
  const Root = {
    setup() {
      context = useA2ui()
      return () =>
        h(
          'main',
          context.surfaces.value.map((surface) =>
            h(A2uiSurface, { key: surface.id, surfaceId: surface.id }),
          ),
        )
    },
  }
  const container = document.createElement('div')
  document.body.appendChild(container)
  app = createApp(Root)
  app.use(createA2ui({ catalogs, onOutbound: (message) => void outbound.push(message) }))
  app.mount(container)
  return { client: context.client, outbound }
}

/** A button bound to its node the way an adapter for a component library would write it. */
const VueButton = defineVueComponent(ButtonApi, {
  name: 'VueButton',
  setup() {
    const { bound, weightStyle } = useA2uiComponent(ButtonApi)
    return () => {
      const props = bound.value
      const disabled = props.isValid === false
      return h(
        'button',
        {
          type: 'button',
          class: 'vue-button',
          style: weightStyle.value,
          disabled,
          onClick: () => {
            if (disabled) return
            void props.action?.()
          },
        },
        [h(A2uiChild, { child: props.child })],
      )
    }
  },
})

describe('Vue components inside official containers', () => {
  it('teleports a Vue Button into the host an official Row created for it', async () => {
    const { client } = mount([extendCatalog(basicCatalog, { components: [VueButton] })])

    client.processMessages(nestedVueButton)
    await settle()

    const row = document.querySelector('a2ui-basic-row')
    expect(row).not.toBeNull()
    expect(row!.querySelector('a2ui-basic-text')?.textContent).toContain('Hello')

    const host = row!.querySelector('a2ui-vue-button')
    expect(host).not.toBeNull()
    const button = host!.querySelector('button.vue-button')
    expect(button).not.toBeNull()
    // The official Text the Button refers to renders inside the Vue button.
    expect(button!.querySelector('a2ui-basic-text')?.textContent).toContain('Click me')
  })

  it('runs the action when the hosted Vue button is clicked', async () => {
    const { client, outbound } = mount([extendCatalog(basicCatalog, { components: [VueButton] })])

    client.processMessages(nestedVueButton)
    await settle()
    document.querySelector<HTMLButtonElement>('a2ui-vue-button button.vue-button')!.click()
    await settle()

    expect(outbound).toHaveLength(1)
    expect(outbound[0]).toMatchObject({ version: '1.0', action: { name: 'ping', surfaceId: 'main' } })
  })

  it('removes the host and its Vue content with the surface', async () => {
    const { client } = mount([extendCatalog(basicCatalog, { components: [VueButton] })])

    client.processMessages(nestedVueButton)
    await settle()
    expect(document.querySelector('a2ui-vue-button button.vue-button')).not.toBeNull()

    client.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'main' } }])
    await settle()

    expect(document.querySelector('a2ui-basic-row')).toBeNull()
    expect(document.querySelector('a2ui-vue-button')).toBeNull()
  })
})

/** A button that marks its native element for the label, as an adapter for a component library should. */
const LabelledVueButton = defineVueComponent(
  ButtonApi,
  {
    name: 'LabelledVueButton',
    setup() {
      const { bound, setAccessibilityTarget } = useA2uiComponent(ButtonApi)
      const button = shallowRef<HTMLButtonElement | null>(null)
      watch(button, (element) => setAccessibilityTarget(element), { flush: 'post' })
      return () =>
        h(
          'button',
          { ref: button, type: 'button', class: 'labelled-button', onClick: () => void bound.value.action?.() },
          [h(A2uiChild, { child: bound.value.child })],
        )
    },
  },
  { tagName: 'a2ui-vue-labelled-button' },
)

/** A container with no element of its own to label: its host labels itself as a group. */
const VueColumn = defineVueComponent(
  ColumnApi,
  {
    name: 'VueColumn',
    setup() {
      const { bound } = useA2uiComponent(ColumnApi)
      return () => h('div', { class: 'vue-column' }, [h(A2uiChild, { children: bound.value.children as never })])
    },
  },
  { tagName: 'a2ui-vue-column' },
)

function vueHostOf(text: string): HTMLElement {
  const host = [...document.querySelectorAll<HTMLElement>('a2ui-vue-labelled-button')].find((element) =>
    element.textContent?.includes(text),
  )
  if (!host) throw new Error(`No Vue button host shows "${text}"`)
  return host
}

describe('@accessibility on Vue components', () => {
  const directCatalog = () => extendCatalog(basicCatalog, { components: [LabelledVueButton, VueColumn] })

  it('labels a Vue component rendered as the surface root', async () => {
    const { client } = mount([directCatalog()])

    client.processMessages(directVueAccessibility)
    await settle()

    const root = document.querySelector<HTMLElement>('a2ui-vue-column')
    expect(root).not.toBeNull()
    expect(root!.querySelector('.vue-column')).not.toBeNull()
    expect(root!.getAttribute('role')).toBe('group')
    expect(root!.getAttribute('aria-label')).toBe('Booking')
    expect(root!.getAttribute('aria-live')).toBe('polite')
  })

  it('labels the element a Vue component inside another Vue component marks', async () => {
    const { client } = mount([directCatalog()])

    client.processMessages(directVueAccessibility)
    await settle()

    const host = vueHostOf('Submit')
    const button = host.querySelector('button.labelled-button')!
    expect(button.getAttribute('aria-label')).toBe('Send Form')
    expect(button.getAttribute('aria-description')).toBe('Submits the booking')
    expect(host.hasAttribute('role')).toBe(false)
    expect(host.hasAttribute('aria-label')).toBe(false)
  })

  it('follows a bound accessibility label', async () => {
    const { client } = mount([directCatalog()])

    client.processMessages(directVueAccessibility)
    await settle()
    client.processMessages([
      { version: '1.0', updateDataModel: { surfaceId: 'main', path: '/label', value: 'Book now' } },
    ])
    await settle()

    expect(vueHostOf('Submit').querySelector('button')!.getAttribute('aria-label')).toBe('Book now')
  })

  it('hides a Vue component and takes it out of the tab order', async () => {
    const { client } = mount([directCatalog()])

    client.processMessages(directVueAccessibility)
    await settle()

    const host = vueHostOf('Hidden')
    expect(host.getAttribute('aria-hidden')).toBe('true')
    expect(host.hasAttribute('inert')).toBe(true)
  })

  it('labels a Vue component an official container holds once, on the element it marks', async () => {
    const { client } = mount([extendCatalog(basicCatalog, { components: [LabelledVueButton] })])

    client.processMessages(hostedVueAccessibility)
    await settle()

    const host = document.querySelector('a2ui-basic-row a2ui-vue-labelled-button')
    expect(host).not.toBeNull()
    expect(host!.querySelector('button')!.getAttribute('aria-label')).toBe('Send Form')
    expect(host!.hasAttribute('role')).toBe(false)
    expect(host!.hasAttribute('aria-label')).toBe(false)
  })

  it('removes the Vue hosts with the surface', async () => {
    const { client } = mount([directCatalog()])

    client.processMessages(directVueAccessibility)
    await settle()
    expect(document.querySelector('a2ui-vue-column')).not.toBeNull()

    client.processMessages([{ version: '1.0', deleteSurface: { surfaceId: 'main' } }])
    await settle()

    expect(document.querySelector('a2ui-vue-column')).toBeNull()
    expect(document.querySelector('a2ui-vue-labelled-button')).toBeNull()
  })
})

describe('A2uiChild', () => {
  it('renders each reference to a repeated child with its own node', async () => {
    const { client } = mount([extendCatalog(basicCatalog, { components: [VueColumn] })])

    client.processMessages({
      version: '1.0',
      createSurface: {
        surfaceId: 'main',
        catalogId: basicCatalog.id,
        components: [
          { id: 'root', component: 'Column', children: ['tag', 'body', 'tag'] },
          { id: 'tag', component: 'Text', text: 'Tag' },
          { id: 'body', component: 'Text', text: 'Body' },
        ],
      },
    })
    await settle()

    const texts = [...document.querySelectorAll<HTMLElement & { node?: { id: string } }>('.vue-column a2ui-basic-text')]
    expect(texts.map((text) => text.textContent?.trim())).toEqual(['Tag', 'Body', 'Tag'])
    expect(new Set(texts.map((text) => text.node?.id)).size).toBe(3)
  })
})

describe('universal host contract and surface metadata', () => {
  it('assigns node on direct Vue hosts without duplicating content and dispatches a2ui-element-connected', async () => {
    const connectedTags: string[] = []
    const onConnected = (event: Event) => {
      const target = (event.composedPath()[0] ?? event.target) as Element | null
      if (target) connectedTags.push(target.tagName.toLowerCase())
    }
    document.body.addEventListener(A2UI_ELEMENT_CONNECTED_EVENT, onConnected)
    try {
      class PlainWebText extends HTMLElement implements A2uiWebComponentElement {
        node?: ComponentNode
      }
      const plainText = { ...TextApi, tagName: 'a2ui-plain-test-text', element: PlainWebText }
      const { client } = mount([extendCatalog(basicCatalog, { components: [VueColumn, VueButton, plainText] })])

      client.processMessages({
        version: '1.0',
        createSurface: {
          surfaceId: 'main',
          catalogId: basicCatalog.id,
          components: [
            { id: 'root', component: 'Column', children: ['btn', 'txt'] },
            { id: 'btn', component: 'Button', child: 'txt', action: { event: { name: 'go' } } },
            { id: 'txt', component: 'Text', text: 'Plain' },
          ],
        },
      })
      await settle()

      const colHost = document.querySelector<A2uiWebComponentElement>('a2ui-vue-column')
      expect(colHost?.node?.componentId).toBe('root')
      expect(colHost?.querySelectorAll('.vue-column')).toHaveLength(1)
      expect(connectedTags).toContain('a2ui-vue-column')
      expect(connectedTags).toContain('a2ui-vue-button')
      expect(connectedTags).toContain('a2ui-plain-test-text')
    } finally {
      document.body.removeEventListener(A2UI_ELEMENT_CONNECTED_EVENT, onConnected)
    }
  })

  it('finds surface via DOM ancestry without relying on deprecated node.context', async () => {
    const { client } = mount([extendCatalog(basicCatalog, { components: [VueButton] })])
    client.processMessages(nestedVueButton)
    await settle()

    const host = document.querySelector<A2uiWebComponentElement>('a2ui-basic-row a2ui-vue-button')!
    expect(host.querySelector('button.vue-button')).not.toBeNull()
    const nodeWithoutContext = Object.create(host.node!, { context: { value: undefined } }) as ComponentNode
    const freshHost = document.createElement(host.tagName) as A2uiWebComponentElement
    document.querySelector('a2ui-basic-row')!.appendChild(freshHost)
    freshHost.node = nodeWithoutContext
    await settle()
    expect(freshHost.querySelector('button.vue-button')).not.toBeNull()
  })

  it('exposes surface and reactive surfaceMetadata from useA2uiComponent', async () => {
    const MetaReader = defineVueComponent(
      TextApi,
      {
        name: 'MetaReader',
        setup() {
          const { surface, surfaceMetadata } = useA2uiComponent(TextApi)
          return () =>
            h('span', { class: 'meta-reader' }, `${surface.value?.id}:${JSON.stringify(surfaceMetadata.value?.extensions ?? {})}`)
        },
      },
      { tagName: 'a2ui-vue-meta-reader' },
    )
    const { client } = mount([extendCatalog(basicCatalog, { components: [MetaReader] })])

    client.processMessages({
      version: '1.0',
      createSurface: {
        surfaceId: 'main',
        catalogId: basicCatalog.id,
        metadata: { extensions: { com_example_density: 'compact' } },
        components: [{ id: 'root', component: 'Text', text: 'ignored' }],
      },
    })
    await settle()
    expect(document.querySelector('.meta-reader')?.textContent).toBe('main:{"com_example_density":"compact"}')

    client.getSurface('main')!.setExtension('com_example_density', 'comfortable')
    await settle()
    expect(document.querySelector('.meta-reader')?.textContent).toBe('main:{"com_example_density":"comfortable"}')
  })
})

describe('Vue 3 best-practice behaviors (V-1 to V-8)', () => {
  it('catches lifecycle hook errors in A2uiVueNode and supports #error slot and plugin errorFallback', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    try {
      const shouldFail = ref(true)
      const FlakyText = defineVueComponent(
        TextApi,
        {
          name: 'FlakyText',
          setup() {
            const { bound } = useA2uiComponent(TextApi)
            onMounted(() => {
              if (shouldFail.value) {
                throw new Error('mounted boom')
              }
            })
            return () => h('span', { class: 'flaky-ok' }, String(bound.value.text ?? ''))
          },
        },
        { tagName: 'a2ui-vue-flaky-text' },
      )
      const CustomFallback = defineComponent({
        props: { componentId: String, error: null, retry: Function },
        setup(props) {
          return () =>
            h('div', { class: 'plugin-fallback' }, [
              h('span', `${props.componentId}:${(props.error as Error)?.message}`),
              h('button', { class: 'plugin-retry', onClick: () => (props.retry as () => void)() }, 'Again'),
            ])
        },
      })

      const client = new A2uiClient({ catalogs: [extendCatalog(basicCatalog, { components: [FlakyText] })] })
      client.processMessages({
        version: '1.0',
        createSurface: {
          surfaceId: 'main',
          catalogId: basicCatalog.id,
          components: [{ id: 'root', component: 'Text', text: 'Recovered' }],
        },
      })

      const container = document.body.appendChild(document.createElement('div'))
      app = createApp({
        render: () => h(A2uiSurface, { surfaceId: 'main' }),
      })
      app.use(createA2ui({ client, errorFallback: CustomFallback }))
      app.mount(container)
      await settle()

      expect(container.querySelector('.plugin-fallback')?.textContent).toContain('root:mounted boom')
      shouldFail.value = false
      container.querySelector<HTMLButtonElement>('.plugin-retry')!.click()
      await settle()
      expect(container.querySelector('.flaky-ok')?.textContent).toBe('Recovered')
      app.unmount()
      app = undefined

      // Surface #error slot takes precedence over plugin errorFallback.
      shouldFail.value = true
      const slotContainer = document.body.appendChild(document.createElement('div'))
      app = createApp({
        render: () =>
          h(
            A2uiSurface,
            { surfaceId: 'main' },
            {
              error: ({ componentId, error }: { componentId: string; error: unknown }) =>
                h('div', { class: 'slot-fallback' }, `slot:${componentId}:${(error as Error).message}`),
            },
          ),
      })
      app.use(createA2ui({ client, errorFallback: CustomFallback }))
      app.mount(slotContainer)
      await settle()
      expect(slotContainer.querySelector('.slot-fallback')?.textContent).toBe('slot:root:mounted boom')
    } finally {
      errorSpy.mockRestore()
    }
  })

  it('applies host layout box and automatic flex weight, and allows opting into display: contents', async () => {
    const WeightedButton = defineVueComponent(
      ButtonApi,
      {
        name: 'WeightedButton',
        setup() {
          const { bound } = useA2uiComponent(ButtonApi)
          return () => [h('button', { type: 'button' }, [h(A2uiChild, { child: bound.value.child })]), h('p', 'Note')]
        },
      },
      { tagName: 'a2ui-vue-weighted-button' },
    )
    const ContentsText = defineVueComponent(
      TextApi,
      {
        name: 'ContentsText',
        setup() {
          const { bound } = useA2uiComponent(TextApi)
          return () => h('span', String(bound.value.text ?? ''))
        },
      },
      { tagName: 'a2ui-vue-contents-text', hostDisplay: 'contents' },
    )

    const { client } = mount([extendCatalog(basicCatalog, { components: [WeightedButton, ContentsText] })])
    client.processMessages({
      version: '1.0',
      createSurface: {
        surfaceId: 'main',
        catalogId: basicCatalog.id,
        components: [
          { id: 'root', component: 'Row', children: ['btn', 'txt'] },
          { id: 'btn', component: 'Button', child: 'lbl', weight: 2, action: { event: { name: 'go' } } },
          { id: 'lbl', component: 'Text', text: 'Go' },
          { id: 'txt', component: 'Text', text: 'Side', weight: 3 },
        ],
      },
    })
    await settle()

    const btnHost = document.querySelector<HTMLElement>('a2ui-vue-weighted-button')!
    expect(btnHost.style.display).toBe('block')
    expect(btnHost.style.flex).toContain('2')

    const txtHost = document.querySelector<HTMLElement>('a2ui-vue-contents-text')!
    expect(txtHost.style.display).toBe('contents')
    expect(txtHost.style.flex).toBe('')
  })

  it('unwraps ComponentPublicInstance $el in accessibilityTargetRef', async () => {
    const InnerUiButton = defineComponent({
      name: 'InnerUiButton',
      render() {
        return h('button', { type: 'button', class: 'ui-lib-btn' }, this.$slots.default?.())
      },
    })
    const WrappedUiButton = defineVueComponent(
      ButtonApi,
      {
        name: 'WrappedUiButton',
        setup() {
          const { bound, accessibilityTargetRef } = useA2uiComponent(ButtonApi)
          return () =>
            h(InnerUiButton, { ref: accessibilityTargetRef as never }, () => [h(A2uiChild, { child: bound.value.child })])
        },
      },
      { tagName: 'a2ui-vue-ui-lib-button' },
    )
    const { client } = mount([extendCatalog(basicCatalog, { components: [WrappedUiButton] })])
    client.processMessages(hostedVueAccessibility)
    await settle()

    const button = document.querySelector<HTMLButtonElement>('a2ui-vue-ui-lib-button button.ui-lib-btn')!
    expect(button.getAttribute('aria-label')).toBe('Send Form')
  })

  it('supports standalone A2uiSurface with :client, :theme, #empty and #loading slots, and root type replacement', async () => {
    const client = new A2uiClient()
    const container = document.body.appendChild(document.createElement('div'))
    app = createApp({
      render: () =>
        h(
          A2uiSurface,
          { surfaceId: 'main', client, theme: { mode: 'dark', primaryColor: '#10b981' } },
          {
            empty: () => h('p', { class: 'empty-state' }, 'No surface'),
            loading: () => h('p', { class: 'loading-state' }, 'Loading root'),
          },
        ),
    })
    app.mount(container)
    await settle()
    expect(container.querySelector('.empty-state')?.textContent).toBe('No surface')

    client.processMessages({
      version: '1.0',
      createSurface: { surfaceId: 'main', catalogId: basicCatalog.id },
    })
    await settle()
    const surfaceEl = container.querySelector<HTMLElement>('.a2ui-surface')!
    expect(surfaceEl.classList.contains('a2ui-dark')).toBe(true)
    expect(surfaceEl.style.getPropertyValue('--a2ui-color-primary')).toBe('#10b981')
    expect(container.querySelector('.loading-state')?.textContent).toBe('Loading root')

    client.processMessages({
      version: '1.0',
      updateComponents: {
        surfaceId: 'main',
        components: [
          { id: 'root', component: 'Row', children: ['t'] },
          { id: 't', component: 'Text', text: 'First' },
        ],
      },
    })
    await settle()
    expect(container.querySelector('a2ui-basic-row')).not.toBeNull()

    // Replacing root from Row to Column swaps the DOM node cleanly via :key="rootNode.id".
    client.processMessages({
      version: '1.0',
      updateComponents: {
        surfaceId: 'main',
        components: [
          { id: 'root', component: 'Column', children: ['t'] },
          { id: 't', component: 'Text', text: 'Second' },
        ],
      },
    })
    await settle()
    expect(container.querySelector('a2ui-basic-row')).toBeNull()
    expect(container.querySelector('a2ui-basic-column')).not.toBeNull()
    expect(container.textContent).toContain('Second')
  })

  it('propagates a dynamically toggled :theme prop on A2uiSurface to descendant useA2ui() consumers', async () => {
    const ThemeEcho = defineVueComponent(
      TextApi,
      {
        name: 'ThemeEcho',
        setup() {
          const { theme } = useA2ui()
          return () => h('span', { class: 'theme-echo' }, `${theme.value.mode ?? 'system'}`)
        },
      },
      { tagName: 'a2ui-vue-theme-echo' },
    )
    const client = new A2uiClient({ catalogs: [extendCatalog(basicCatalog, { components: [ThemeEcho] })] })
    client.processMessages({
      version: '1.0',
      createSurface: {
        surfaceId: 'main',
        catalogId: basicCatalog.id,
        components: [{ id: 'root', component: 'Text', text: 'x' }],
      },
    })
    const override = shallowRef<{ mode: 'light' | 'dark' } | undefined>(undefined)
    const container = document.body.appendChild(document.createElement('div'))
    app = createApp({
      render: () => h(A2uiSurface, { surfaceId: 'main', theme: override.value }),
    })
    app.use(createA2ui({ client, theme: { mode: 'light' } }))
    app.mount(container)
    await settle()
    expect(container.querySelector('.theme-echo')?.textContent).toBe('light')

    override.value = { mode: 'dark' }
    await settle()
    expect(container.querySelector('.theme-echo')?.textContent).toBe('dark')
  })
})
