import { effect, getValue, peekValue, type Signal } from '@a2ui/web_core'
import { shallowRef, toValue, watch, type MaybeRefOrGetter, type ShallowRef } from 'vue'

/**
 * Mirrors an `@a2ui/web_core` signal (or a ref / getter returning one) into a
 * read-only Vue ref. The subscription swaps automatically when `source`
 * changes and ends with the current effect scope, so call it from setup.
 */
export function useSignal<T>(
  source: MaybeRefOrGetter<Signal<T> | undefined>,
): Readonly<ShallowRef<T | undefined>> {
  const value = shallowRef<T | undefined>(undefined)
  watch(
    () => toValue(source),
    (signal, _previous, onCleanup) => {
      if (!signal) {
        value.value = undefined
        return
      }
      value.value = peekValue(signal)
      const stop = effect(() => {
        value.value = getValue(signal)
      })
      onCleanup(stop)
    },
    { immediate: true, flush: 'sync' },
  )
  return value
}
