import { computed, inject, type ComputedRef, type CSSProperties, type ShallowRef } from 'vue'
import type { A2uiMetadata, ComponentApi, ComponentNode } from '@a2ui/web_core'
import { A2UI_ACCESSIBILITY_KEY, A2UI_NODE_KEY, type A2uiAccessibilityTargets } from '../plugin/context'
import { useNodeProps } from '../reactivity/useNodeProps'
import { useSignal } from '../reactivity/useSignal'
import type { A2uiComponentProps } from './types'

export interface UseA2uiComponentResult<Api extends ComponentApi = ComponentApi> {
  /** The resolved node being rendered. */
  readonly node: ComponentNode
  /** Resolved props: values, `setXxx` setters, actions, child references and validation flags. */
  readonly bound: ShallowRef<A2uiComponentProps<Api>>
  /** The component's `@metadata` envelope. */
  readonly metadata: ShallowRef<A2uiMetadata | undefined>
  /** `flex` style for `weight`, for components whose root is a flex item. */
  readonly weightStyle: ComputedRef<CSSProperties | undefined>
  /** Marks the element that receives the accessibility label and validation state. */
  readonly setAccessibilityTarget: (element: Element | null) => void
  /** Marks the element that lists the validation errors, for `aria-describedby`. */
  readonly setValidationErrorsTarget: (element: Element | null) => void
}

const NO_TARGETS: A2uiAccessibilityTargets = {
  setTarget: () => {},
  setErrors: () => {},
}

/**
 * Binds a Vue component to the A2UI node it renders. Call it from `setup` in a
 * component passed to `defineVueComponent`.
 *
 * ```ts
 * const { bound, weightStyle } = useA2uiComponent(ButtonApi)
 * ```
 */
export function useA2uiComponent<Api extends ComponentApi = ComponentApi>(
  _api?: Api,
): UseA2uiComponentResult<Api> {
  const node = inject(A2UI_NODE_KEY)
  if (!node) {
    throw new Error(
      '[a2ui-vue] useA2uiComponent() must be called in a component that a2ui-vue renders, i.e. one passed to defineVueComponent().',
    )
  }
  const targets = inject(A2UI_ACCESSIBILITY_KEY, NO_TARGETS)
  const bound = useNodeProps(node) as ShallowRef<A2uiComponentProps<Api>>
  const metadata = useSignal(node.metadata)
  const weightStyle = computed<CSSProperties | undefined>(() => {
    const weight = (bound.value as Record<string, unknown>).weight
    return typeof weight === 'number' ? { flex: String(weight) } : undefined
  })
  return {
    node,
    bound,
    metadata,
    weightStyle,
    setAccessibilityTarget: (element) => targets.setTarget(element),
    setValidationErrorsTarget: (element) => targets.setErrors(element),
  }
}
