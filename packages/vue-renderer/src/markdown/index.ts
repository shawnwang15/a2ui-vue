import type { MarkdownRenderer } from '@a2ui/web_core'
import { setMarkdownRenderer } from '@a2ui/web_core/universal/host'
import { renderMarkdown } from '@a2ui/markdown-it'

export { renderMarkdown }
export type { MarkdownRenderer, MarkdownRendererOptions } from '@a2ui/web_core'

/**
 * Registers the Markdown renderer the official `Text` component uses. The
 * renderer must sanitize its own HTML; `@a2ui/markdown-it` does.
 */
export function installMarkdown(renderer: MarkdownRenderer = renderMarkdown): void {
  setMarkdownRenderer(renderer)
}
