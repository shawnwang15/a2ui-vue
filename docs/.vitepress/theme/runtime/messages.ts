import type { A2uiInboundPayload } from 'a2ui-vue'

export const CATALOG_ID = 'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json'

export function asMessages(payload: unknown): A2uiInboundPayload {
  return payload as A2uiInboundPayload
}

export function messageList(payload: unknown): unknown[] {
  if (Array.isArray(payload)) {
    return [...payload]
  }
  if (
    payload &&
    typeof payload === 'object' &&
    'messages' in payload &&
    Array.isArray((payload as { messages: unknown }).messages)
  ) {
    return [...(payload as { messages: unknown[] }).messages]
  }
  return [payload]
}

export function cloneJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}
