import type { ComponentNode, SurfaceModel } from '@a2ui/web_core'
import type { Component, ComputedRef, InjectionKey, ShallowRef, VNodeChild } from 'vue'
import type { A2uiClient } from '../core/client'
import type { HostPortalRegistry } from '../host/portalRegistry'
import type { A2uiTheme } from '../theme'

/** Props passed to a custom error fallback component or `<A2uiSurface #error>` slot. */
export interface A2uiErrorFallbackProps {
  readonly componentId: string
  readonly error: unknown
  readonly retry: () => void
}

/** One rendered surface and the registry of host elements waiting for Vue content in it. */
export interface A2uiSurfaceScope {
  readonly surface: SurfaceModel
  readonly registry: HostPortalRegistry
  readonly errorSlot?: (props: A2uiErrorFallbackProps) => VNodeChild
}

export interface A2uiContext {
  readonly client: A2uiClient
  /** Active surfaces in the order the agent created them. */
  readonly surfaces: ShallowRef<readonly SurfaceModel[]>
  readonly theme: ShallowRef<A2uiTheme>
  readonly setTheme: (theme: A2uiTheme) => void
  /** Optional custom fallback rendered when a Vue component throws. */
  readonly errorFallback?: Component
}

/** Where a hosted view marks the elements its host's ARIA attributes target. */
export interface A2uiAccessibilityTargets {
  setTarget(element: Element | null): void
  setErrors(element: Element | null): void
}

export const A2UI_CONTEXT_KEY: InjectionKey<A2uiContext> = Symbol.for('a2ui-vue:context')
export const A2UI_SURFACE_KEY: InjectionKey<ComputedRef<A2uiSurfaceScope | undefined>> = Symbol.for(
  'a2ui-vue:surface',
)
export const A2UI_NODE_KEY: InjectionKey<ComponentNode> = Symbol.for('a2ui-vue:node')
export const A2UI_ACCESSIBILITY_KEY: InjectionKey<A2uiAccessibilityTargets> = Symbol.for('a2ui-vue:accessibility')
