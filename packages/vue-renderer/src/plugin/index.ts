import { computed, inject, shallowRef, type App, type ComputedRef, type CSSProperties, type Plugin } from 'vue'
import type { MarkdownRenderer, SurfaceModel } from '@a2ui/web_core'
import { injectBasicCatalogStyles } from '@a2ui/web_core/v1_0'
import { A2uiClient, type A2uiClientOptions } from '../core/client'
import { installMarkdown } from '../markdown'
import { defaultA2uiTheme, themeToClass, themeToStyle, type A2uiTheme } from '../theme'
import { A2UI_CONTEXT_KEY, type A2uiContext } from './context'

export { A2UI_CONTEXT_KEY, A2UI_SURFACE_KEY } from './context'

interface A2uiPluginBaseOptions {
  /** Host-side theme. A2UI 1.0 carries no theme on the wire, so this is the only place a theme lives. */
  readonly theme?: A2uiTheme
  /** Replaces the Markdown renderer the official `Text` uses. */
  readonly markdown?: MarkdownRenderer
}

type Never<T> = { readonly [K in keyof T]?: never }

/** Either the options of a client the plugin creates, or a client you created yourself, never both. */
export type A2uiPluginOptions =
  | (A2uiPluginBaseOptions & A2uiClientOptions & { readonly client?: never })
  | (A2uiPluginBaseOptions &
      Never<A2uiClientOptions> & {
        /**
         * Shares one client between applications, or with code that drives the processor directly.
         * Configure `catalogs`, `onOutbound` and `onError` on that client: the plugin cannot change them.
         */
        readonly client: A2uiClient
      })

const CLIENT_OPTION_KEYS = ['catalogs', 'onOutbound', 'onError'] as const satisfies readonly (keyof A2uiClientOptions)[]

/**
 * Vue plugin that installs the A2UI runtime: one client per application, the
 * official basic catalog styles, the Markdown renderer and the theme.
 *
 * ```ts
 * app.use(createA2ui({ onOutbound: (message) => send(message) }))
 * ```
 *
 * With a shared `client`, configure `catalogs`, `onOutbound` and `onError` on
 * that client; passing them here as well throws.
 */
export function createA2ui(options: A2uiPluginOptions = {}): Plugin {
  return {
    install(app: App) {
      const conflicting = options.client ? CLIENT_OPTION_KEYS.filter((key) => key in options) : []
      if (conflicting.length > 0) {
        throw new Error(
          `[a2ui-vue] createA2ui() got a client together with ${conflicting.join(', ')}. ` +
            'Those options only configure a client the plugin creates; pass them to new A2uiClient() instead.',
        )
      }
      const ownsClient = options.client === undefined
      const client = options.client ?? new A2uiClient(options)
      const surfaces = shallowRef<readonly SurfaceModel[]>([...client.getSurfaces().values()])
      const onCreated = client.onSurfaceCreated((surface) => {
        if (!surfaces.value.includes(surface)) {
          surfaces.value = [...surfaces.value, surface]
        }
      })
      const onDeleted = client.onSurfaceDeleted((surfaceId) => {
        surfaces.value = surfaces.value.filter((surface) => surface.id !== surfaceId)
      })
      const theme = shallowRef<A2uiTheme>(options.theme ?? defaultA2uiTheme)
      installMarkdown(options.markdown)
      injectBasicCatalogStyles()
      const context: A2uiContext = {
        client,
        surfaces,
        theme,
        setTheme: (next) => {
          theme.value = next
        },
      }
      app.provide(A2UI_CONTEXT_KEY, context)
      app.onUnmount(() => {
        onCreated.unsubscribe()
        onDeleted.unsubscribe()
        if (ownsClient) {
          client.dispose()
        }
      })
    },
  }
}

/** The A2UI runtime of the current application. */
export function useA2ui(): A2uiContext {
  const context = inject(A2UI_CONTEXT_KEY, null)
  if (!context) {
    throw new Error('[a2ui-vue] No A2UI runtime. Install it first: app.use(createA2ui()).')
  }
  return context
}

/** The theme as CSS custom properties and a color-scheme class, ready for a surface root. */
export function useA2uiTheme(): {
  readonly themeClass: ComputedRef<string | undefined>
  readonly themeStyle: ComputedRef<CSSProperties>
} {
  const { theme } = useA2ui()
  return {
    themeClass: computed(() => themeToClass(theme.value)),
    themeStyle: computed(() => themeToStyle(theme.value)),
  }
}
