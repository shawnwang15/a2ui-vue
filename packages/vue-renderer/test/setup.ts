/**
 * jsdom before 29 ships no constructable stylesheets. The official basic
 * components adopt theirs that way, so give them the two calls they make.
 */
if (typeof document !== 'undefined' && !document.adoptedStyleSheets) {
  Object.defineProperty(document, 'adoptedStyleSheets', {
    configurable: true,
    writable: true,
    value: [],
  })
}

if (typeof CSSStyleSheet !== 'undefined' && !CSSStyleSheet.prototype.replaceSync) {
  CSSStyleSheet.prototype.replaceSync = function (this: CSSStyleSheet, cssText: string) {
    const style = document.createElement('style')
    style.textContent = cssText
    document.head.appendChild(style)
  } as typeof CSSStyleSheet.prototype.replaceSync
}
