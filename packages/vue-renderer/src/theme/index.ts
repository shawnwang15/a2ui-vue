import { computeColorVariant, isValidCssColor } from '@a2ui/web_core/v1_0'
import type { CSSProperties } from 'vue'

/**
 * Host-side theme for the official `--a2ui-*` custom properties. A2UI 1.0 took
 * the theme out of the protocol, so an agent can no longer restyle a surface;
 * the application that embeds the renderer owns the look.
 */
export interface A2uiTheme {
  /** Brand color for highlights: primary buttons, active tabs, focused inputs. */
  readonly primaryColor?: string
  /** Forced color scheme. Defaults to the operating system preference. */
  readonly mode?: 'light' | 'dark' | 'system'
  /** Any other `--a2ui-*` token, e.g. `{ '--a2ui-border-radius': '12px' }`. */
  readonly tokens?: Readonly<Record<string, string>>
}

export const defaultA2uiTheme: A2uiTheme = { mode: 'system', primaryColor: '#6a6dcd' }

/** The theme as inline custom properties; they inherit to every component below. */
export function themeToStyle(theme: A2uiTheme): CSSProperties {
  const style: Record<string, string> = {
    colorScheme: theme.mode === 'dark' ? 'dark' : theme.mode === 'light' ? 'light' : 'light dark',
  }
  if (theme.primaryColor && isValidCssColor(theme.primaryColor)) {
    style['--a2ui-color-primary'] = theme.primaryColor
    style['--a2ui-color-primary-light'] = computeColorVariant('light', { colorVar: '--a2ui-color-primary' })
    style['--a2ui-color-primary-dark'] = computeColorVariant('dark', { colorVar: '--a2ui-color-primary' })
    style['--a2ui-color-primary-hover'] = computeColorVariant('hover', {
      darkVar: '--a2ui-color-primary-dark',
      lightVar: '--a2ui-color-primary-light',
    })
  }
  if (theme.tokens) {
    Object.assign(style, theme.tokens)
  }
  return style as CSSProperties
}

/** The class the basic catalog styles read for a forced color scheme. */
export function themeToClass(theme: A2uiTheme): string | undefined {
  if (theme.mode === 'dark') {
    return 'a2ui-dark'
  }
  if (theme.mode === 'light') {
    return 'a2ui-light'
  }
  return undefined
}
