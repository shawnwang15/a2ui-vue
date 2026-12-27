import { onUnmounted, shallowRef } from 'vue'
import {
  basicCatalog,
  createA2uiClient,
  isActionMessage,
  type A2uiClient,
  type A2uiOutboundMessage,
  type RendererErrorMessage,
  type SurfaceModel,
} from 'a2ui-vue'
import { bookingFormMessages, confirmationMessages } from '../examples/builders'
import type { DocsLocale } from '../i18n/messages'
import { vueCatalog, type CatalogKind } from './catalogs'
import { asMessages, messageList } from './messages'

export function useExampleRuntime(locale: DocsLocale, simulateAgent: boolean) {
  const client = shallowRef<A2uiClient>()
  const surfaces = shallowRef<readonly SurfaceModel[]>([])
  const events = shallowRef<A2uiOutboundMessage[]>([])
  const errors = shallowRef<RendererErrorMessage[]>([])
  const warnings = shallowRef<string[]>([])
  const data = shallowRef<Record<string, unknown>>({})
  const incoming = shallowRef<unknown[]>([])
  let subscriptions: Array<{ unsubscribe(): void }> = []

  function snapshot() {
    data.value = Object.fromEntries(surfaces.value.map((s) => [s.id, s.dataModel.get('/')]))
  }

  function observe() {
    for (const sub of subscriptions) sub.unsubscribe()
    surfaces.value = Array.from(client.value!.getSurfaces().values())
    subscriptions = surfaces.value.map((s) => s.dataModel.subscribe('/', snapshot))
    snapshot()
  }

  function append(payload: unknown) {
    incoming.value = incoming.value.concat(messageList(payload))
    client.value!.processMessages(asMessages(payload))
    observe()
  }

  function answer(message: A2uiOutboundMessage) {
    if (!isActionMessage(message)) return
    const context = message.action.context ?? {}
    const restaurantName = String(context.restaurantName ?? '')
    if (message.action.name === 'book_restaurant') {
      append(bookingFormMessages(locale, { restaurantName, address: String(context.address ?? '') }))
    } else if (message.action.name === 'submit_booking') {
      append(
        confirmationMessages(locale, {
          restaurantName,
          partySize: String(context.partySize ?? '2'),
          reservationTime: String(context.reservationTime ?? ''),
          dietary: String(context.dietary ?? ''),
          seating: String(context.seating ?? ''),
        }),
      )
    }
  }

  function dispose() {
    for (const sub of subscriptions) sub.unsubscribe()
    subscriptions = []
    client.value?.dispose()
  }

  // A batch can partially succeed. Never apply an editor draft to the visible client.
  function replace(payload: unknown, kind: CatalogKind = 'official') {
    const failures: RendererErrorMessage[] = []
    const notices: string[] = []
    const next = createA2uiClient({
      catalogs: kind === 'vue' ? [vueCatalog] : [basicCatalog],
      onOutbound(message) {
        if (client.value !== next) return
        events.value = [message, ...events.value].slice(0, 30)
        if (simulateAgent) answer(message)
      },
      onError(error) {
        if (client.value === next) errors.value = [error]
        else failures.push(error)
      },
      onWarning(warning) {
        if (client.value === next) warnings.value = [warning.message]
        else notices.push(warning.message)
      },
    })
    const rejected = next.processMessages(asMessages(payload))
    errors.value = rejected.length ? rejected : failures
    if (errors.value.length) {
      next.dispose()
      return false
    }
    dispose()
    events.value = []
    warnings.value = notices
    incoming.value = messageList(payload)
    client.value = next
    observe()
    return true
  }

  onUnmounted(dispose)
  return { client, surfaces, events, errors, warnings, data, incoming, append, replace }
}
