// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick, shallowRef, watch } from 'vue'
import type { Catalog, OutboundMessageListener } from '@a2ui/web_core'
import { basicCatalog, ButtonApi, ColumnApi } from '@a2ui/web_core/v1_0'
import {
  A2uiChild,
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
