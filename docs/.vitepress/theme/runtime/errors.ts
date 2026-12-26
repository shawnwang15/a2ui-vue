import type { RendererErrorMessage } from 'a2ui-vue'
import type { DocsCopy } from '../i18n/messages'

export interface FriendlyError {
  readonly title: string
  readonly detail: string
  readonly raw: string
}

const COMPONENT_REF = /(?:component|child|id)\s+['"]?([A-Za-z0-9_]+)['"]?/i

export function friendlyError(error: RendererErrorMessage | string, copy: DocsCopy): FriendlyError {
  const raw = typeof error === 'string' ? error : `${error.error.code}: ${error.error.message}`
  const message = typeof error === 'string' ? error : error.error.message
  const missing =
    message.match(/component ['"]?([A-Za-z0-9_]+)['"]? (?:was )?not found/i) ??
    message.match(/unknown component ['"]?([A-Za-z0-9_]+)['"]?/i) ??
    message.match(/missing component ['"]?([A-Za-z0-9_]+)['"]?/i) ??
    (/not found|missing/i.test(message) ? message.match(COMPONENT_REF) : null)

  if (missing?.[1]) {
    return {
      title: `${copy.missingComponent} \`${missing[1]}\``,
      detail: copy.missingComponentHint,
      raw,
    }
  }

  if (typeof error !== 'string' && error.error.code === 'VALIDATION_FAILED') {
    return {
      title: copy.protocolError,
      detail: message,
      raw,
    }
  }

  return {
    title: copy.protocolError,
    detail: message,
    raw,
  }
}

export function parseJson(text: string): { ok: true; value: unknown } | { ok: false; message: string } {
  try {
    return { ok: true, value: JSON.parse(text) as unknown }
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : String(error) }
  }
}
