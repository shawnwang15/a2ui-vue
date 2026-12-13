import { effect, getValue, peekValue, type Signal } from '@a2ui/web_core'
import { getCurrentScope, onScopeDispose, shallowRef, type ShallowRef } from 'vue'

/**
 * Mirrors an `@a2ui/web_core` signal into a Vue ref. The subscription ends with
 * the current effect scope, so call it from component setup.
 */
export function useSignal<T>(source: Signal<T> | undefined): ShallowRef<T | undefined> {
  const value = shallowRef<T | undefined>(source ? peekValue(source) : undefined)
  if (!source) {
    return value
  }
  const stop = effect(() => {
    value.value = getValue(source)
  })
  if (getCurrentScope()) {
    onScopeDispose(stop)
  }
  return value
}
