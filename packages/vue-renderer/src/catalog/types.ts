import type { ComponentApi, InferredComponentApiSchemaType, ResolveA2uiProps } from '@a2ui/web_core'
import type { z } from 'zod'

/**
 * The props a Vue component receives for a component API: resolved values, a
 * `setXxx` setter per bindable property, `() => Promise<void>` actions, child
 * references and the `isValid` / `validationErrors` flags of `@checks`.
 *
 * It is the same shape the official renderers give their views, so a component
 * written for one can be ported to the other without touching its props.
 */
export type A2uiComponentProps<Api extends ComponentApi = ComponentApi> = ResolveA2uiProps<
  InferredComponentApiSchemaType<Api>
>

/** Any entry a renderer catalog can hold: an official custom element or a Vue implementation. */
export type A2uiCatalogComponent = ComponentApi<z.ZodTypeAny>
