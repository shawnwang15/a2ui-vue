import type { A2uiTheme } from 'a2ui-vue'

/**
 * Background gradient and `--a2ui-*` component overrides ported from the
 * official A2UI Restaurant Finder theme (`restaurant-theme.ts` / `styles.css`).
 */
export const RESTAURANT_BACKGROUND = `radial-gradient(
    at 0% 0%,
    light-dark(rgba(161, 196, 253, 0.3), rgba(6, 182, 212, 0.15)) 0px,
    transparent 50%
  ),
  radial-gradient(
    at 100% 0%,
    light-dark(rgba(255, 226, 226, 0.3), rgba(59, 130, 246, 0.15)) 0px,
    transparent 50%
  ),
  radial-gradient(
    at 100% 100%,
    light-dark(rgba(162, 210, 255, 0.3), rgba(20, 184, 166, 0.15)) 0px,
    transparent 50%
  ),
  radial-gradient(
    at 0% 100%,
    light-dark(rgba(255, 200, 221, 0.3), rgba(99, 102, 241, 0.15)) 0px,
    transparent 50%
  ),
  linear-gradient(
    120deg,
    light-dark(#f0f4f8, #0f172a) 0%,
    light-dark(#e2e8f0, #1e293b) 100%
  )`

export const restaurantTheme: A2uiTheme = {
  mode: 'system',
  primaryColor: '#6a6dcd',
  tokens: {
    '--restaurant-background': RESTAURANT_BACKGROUND,

    // Official restaurant palette tokens
    '--n-100': '#ffffff',
    '--n-95': '#f1f1f1',
    '--n-90': '#e2e2e2',
    '--n-80': '#c6c6c6',
    '--n-70': '#ababab',
    '--n-40': '#5e5e5e',
    '--n-30': '#474747',
    '--n-20': '#303030',
    '--n-10': '#1b1b1b',
    '--n-0': '#000000',
    '--p-70': '#a0a3ff',
    '--p-60': '#8487ea',
    '--p-40': '#5154b3',
    '--p-30': '#383b99',
    '--e-95': '#ffedea',
    '--e-80': '#ffb4ab',
    '--e-40': '#ba1a1a',

    // Button overrides
    '--a2ui-button-background':
      'linear-gradient(135deg, light-dark(var(--p-70), var(--p-40)) 0%, light-dark(var(--p-60), var(--p-30)) 100%)',
    '--a2ui-button-border': 'none',
    '--a2ui-button-box-shadow': '0 4px 15px rgba(102, 126, 234, 0.4)',
    '--a2ui-button-font-weight': '500',
    '--a2ui-button-border-radius': '9999px',

    // Markdown link overrides (`More Info`)
    '--a2ui-text-a-color': 'light-dark(var(--e-40), var(--e-80))',
    '--a2ui-text-a-font-weight': 'bold',

    // Card overrides
    '--a2ui-card-border': 'none',
    '--a2ui-card-border-radius': '24px',
    '--a2ui-card-background':
      'radial-gradient(circle at top left, light-dark(transparent, rgba(6, 182, 212, 0.15)), transparent 40%), ' +
      'radial-gradient(circle at bottom right, light-dark(transparent, rgba(139, 92, 246, 0.15)), transparent 40%), ' +
      'linear-gradient(135deg, light-dark(rgba(255, 255, 255, 0.7), rgba(30, 41, 59, 0.7)), light-dark(rgba(255, 255, 255, 0.7), rgba(15, 23, 42, 0.8)))',

    // Image overrides
    '--a2ui-image-border-radius': '12px',

    // Form & list overrides
    '--a2ui-checkbox-label-font-size': '0.875rem',
    '--a2ui-checkbox-background': 'light-dark(var(--n-100), var(--n-20))',
    '--a2ui-checkbox-border': '1px solid light-dark(var(--p-60), var(--p-40))',
    '--a2ui-choicepicker-gap': '0.5rem',
    '--a2ui-choicepicker-padding': '0.5rem',
    '--a2ui-choicepicker-label-color': 'light-dark(var(--n-20), var(--n-90))',
    '--a2ui-choicepicker-label-font-size': '0.875rem',
    '--a2ui-datetimeinput-background': 'light-dark(var(--n-100), var(--n-20))',
    '--a2ui-datetimeinput-border': '1px solid light-dark(var(--n-80), var(--n-30))',
    '--a2ui-datetimeinput-padding': '0.5rem',
    '--a2ui-list-padding': '0.5rem',
    '--a2ui-slider-track-margin': '0.25rem 0',
    '--a2ui-slider-thumb-margin': '-0.25rem 0',
  },
}
