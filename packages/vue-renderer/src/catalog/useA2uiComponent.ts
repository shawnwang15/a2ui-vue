import {
  computed,
  inject,
  type ComponentPublicInstance,
  type ComputedRef,
  type CSSProperties,
  type ShallowRef,
} from 'vue'
import type { A2uiMetadata, ComponentApi, ComponentNode, SurfaceModel } from '@a2ui/web_core'
import {
  A2UI_ACCESSIBILITY_KEY,
  A2UI_NODE_KEY,
  A2UI_SURFACE_KEY,
  type A2uiAccessibilityTargets,
} from '../plugin/context'
import { useNodeProps } from '../reactivity/useNodeProps'
import { useSignal } from '../reactivity/useSignal'
import type { A2uiComponentProps } from './types'

/** A DOM element or Vue component instance (whose `$el` is an `Element`) that can receive ARIA attributes. */
export type A2uiElementTarget = Element | ComponentPublicInstance | null | undefined

export interface UseA2uiComponentResult<Api extends ComponentApi = ComponentApi> {
  /** The resolved node being rendered. */
  readonly node: ComponentNode
  /**
   * Resolved props: values, `setXxx` setters, actions, child references and validation flags.
   * A component with `@checks` also gets `isValid`, `validationErrors` and `validationResults`;
   * a failed rule of `warning` or `info` severity shows in `validationResults` and keeps `isValid` true.
   */
  readonly bound: Readonly<ShallowRef<A2uiComponentProps<Api>>>
  /** The component's `@metadata` envelope. */
  readonly metadata: Readonly<ShallowRef<A2uiMetadata | undefined>>
  /** The surface this component is rendered in. */
  readonly surface: ComputedRef<SurfaceModel | undefined>
  /** The `metadata` of the surface (`createSurface.metadata`), kept current. */
  readonly surfaceMetadata: Readonly<ShallowRef<A2uiMetadata | undefined>>
  /** `flex` style for `weight`, for components opting into `hostDisplay: 'contents'`. */
  readonly weightStyle: ComputedRef<CSSProperties | undefined>
  /** Marks the element (or Vue component instance) that receives the accessibility label and validation state. */
  readonly setAccessibilityTarget: (target: A2uiElementTarget) => void
  /** Marks the element (or Vue component instance) that lists the validation errors, for `aria-describedby`. */
  readonly setValidationErrorsTarget: (target: A2uiElementTarget) => void
  /** Template `:ref` callback that marks the bound element or component instance as the accessibility target. */
  readonly accessibilityTargetRef: (target: Element | ComponentPublicInstance | null) => void
  /** Template `:ref` callback that marks the bound element or component instance as the validation errors target. */
  readonly validationErrorsRef: (target: Element | ComponentPublicInstance | null) => void
}

const NO_TARGETS: A2uiAccessibilityTargets = {
  setTarget: () => {},
  setErrors: () => {},
}

function resolveDomElement(target: A2uiElementTarget): Element | null {
  if (!target) {
    return null
  }
  if (typeof Element !== 'undefined' && target instanceof Element) {
    return target
  }
  if (typeof target === 'object' && '$el' in target) {
    const el = (target as ComponentPublicInstance).$el
    if (typeof Element !== 'undefined' && el instanceof Element) {
      return el
    }
  }
  return null
}

/**
 * Binds a Vue component to the A2UI node it renders. Call it from `setup` in a
 * component passed to `defineVueComponent`.
 *
 * ```ts
 * const { bound, accessibilityTargetRef } = useA2uiComponent(ButtonApi)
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
  const bound = useNodeProps(node) as Readonly<ShallowRef<A2uiComponentProps<Api>>>
  const metadata = useSignal(node.metadata)
  const scope = inject(A2UI_SURFACE_KEY, undefined)
  const surface = computed(() => scope?.value?.surface)
  const surfaceMetadata = useSignal(() => surface.value?.metadataSignal)
  const weightStyle = computed<CSSProperties | undefined>(() => {
    const weight = (bound.value as Record<string, unknown>).weight
    return typeof weight === 'number' ? { flex: String(weight) } : undefined
  })
  const setAccessibilityTarget = (target: A2uiElementTarget): void => {
    targets.setTarget(resolveDomElement(target))
  }
  const setValidationErrorsTarget = (target: A2uiElementTarget): void => {
    targets.setErrors(resolveDomElement(target))
  }
  return {
    node,
    bound,
    metadata,
    surface,
    surfaceMetadata,
    weightStyle,
    setAccessibilityTarget,
    setValidationErrorsTarget,
    accessibilityTargetRef: setAccessibilityTarget,
    validationErrorsRef: setValidationErrorsTarget,
  }
}
