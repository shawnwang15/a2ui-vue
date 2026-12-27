import { A2uiExpressionError, A2uiIntegrityError, isValidUax31Identifier, type CallOptions } from '@a2ui/web_core'
import type { FunctionCall } from '@a2ui/web_core/v1_0'
import type { A2uiClient } from './client'

/**
 * Calls a function the renderer does not implement. The processor sends a
 * `callAgentFunction` message through the outbound handler and resolves with the
 * agent's `agentFunctionResponse`, so the handler must be wired to a live agent.
 *
 * The call resolves its catalog on the surface as a binding would, and the
 * message always names it: the call's own `catalogId`, or else the surface's
 * default. A function that catalog declares is checked first: it must not be
 * `agentOnly`, and `args`, already resolved values, are validated against its
 * schema, with the schema's defaults applied.
 *
 * A name that is not a UAX #31 identifier never leaves the renderer. Under strict
 * validation, neither does a function no catalog declares, as the processor refuses
 * undeclared calls from a binding. The arguments must be representable in JSON.
 */
export async function callAgentFunction<T = unknown>(
  client: A2uiClient,
  surfaceId: string,
  call: FunctionCall,
  options?: CallOptions,
): Promise<T> {
  return client.processor.callAgentFunction<T>(surfaceId, resolveAgentCall(client, surfaceId, call), options)
}

function resolveAgentCall(client: A2uiClient, surfaceId: string, call: FunctionCall): FunctionCall {
  const name = call['@call']
  if (typeof name !== 'string' || name === '' || name.startsWith('@')) {
    throw new A2uiExpressionError(
      `Function '${String(name)}' cannot be called on the agent: system functions always run in the renderer.`,
      String(name),
    )
  }
  const surface = client.getSurface(surfaceId)
  if (!surface) {
    throw new A2uiIntegrityError(`Surface '${surfaceId}' does not exist.`, undefined, 'INTEGRITY_ERROR', { surfaceId })
  }
  if (!isValidUax31Identifier(name)) {
    throw new A2uiExpressionError(`Function name '${name}' is not a valid UAX #31 identifier.`, name)
  }
  const catalog = surface.resolveCatalog(call.catalogId, `Function call '${name}'`)
  let args = (call.args ?? {}) as Record<string, unknown>
  const declared = catalog.functions.get(name)
  if (!declared && client.validationConfig.allowUnknownElements !== true) {
    throw new A2uiExpressionError(
      `Function '${name}' is not declared in catalog '${catalog.id}', and this renderer validates strictly.`,
      name,
    )
  }
  if (declared) {
    if (typeof declared.execute === 'function') {
      throw new A2uiExpressionError(
        `Function '${name}' runs in the renderer: catalog '${catalog.id}' implements it.`,
        name,
      )
    }
    if (declared.allowedCallers === 'agentOnly') {
      throw new A2uiExpressionError(`Function '${name}' cannot be called by renderer (allowedCallers is agentOnly).`, name)
    }
    if (declared.requiresUserActivation) {
      throw new A2uiExpressionError(
        `Function '${name}' requires user activation, so it runs in the renderer and cannot be called on the agent.`,
        name,
      )
    }
    const parsed = declared.schema.safeParse(args)
    if (!parsed.success) {
      throw new A2uiExpressionError(`Validation failed for function '${name}': ${parsed.error.message}`, name, parsed.error.issues)
    }
    args = parsed.data as Record<string, unknown>
  }
  assertJsonArgs(name, args)
  return { '@call': name, catalogId: catalog.id, args } as FunctionCall
}

/** Arguments travel as JSON, so a value JSON cannot represent fails here instead of being altered on the wire. */
function assertJsonArgs(name: string, value: unknown, path = 'args', seen = new Set<object>()): void {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') {
    return
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new A2uiExpressionError(`Argument '${path}' of '${name}' is not a finite number.`, name)
    }
    return
  }
  if (Array.isArray(value)) {
    if (seen.has(value)) {
      throw new A2uiExpressionError(`Argument '${path}' of '${name}' contains a circular reference.`, name)
    }
    seen.add(value)
    try {
      value.forEach((item, index) => assertJsonArgs(name, item, `${path}[${index}]`, seen))
    } finally {
      seen.delete(value)
    }
    return
  }
  if (typeof value === 'object' && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null)) {
    if (seen.has(value)) {
      throw new A2uiExpressionError(`Argument '${path}' of '${name}' contains a circular reference.`, name)
    }
    seen.add(value)
    try {
      for (const [key, item] of Object.entries(value)) {
        // An undefined property is omitted from the JSON, as `SurfaceModel` omits it.
        if (item !== undefined) {
          assertJsonArgs(name, item, `${path}.${key}`, seen)
        }
      }
    } finally {
      seen.delete(value)
    }
    return
  }
  throw new A2uiExpressionError(`Argument '${path}' of '${name}' cannot be represented in JSON.`, name)
}
