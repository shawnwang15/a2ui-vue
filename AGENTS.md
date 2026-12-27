# AGENTS.md

## Verification (run from the repository root)

- `pnpm test` — Vitest suite of the `a2ui-vue` library (`packages/vue-renderer/test`). Rendering tests opt into jsdom with `// @vitest-environment jsdom`.
- `pnpm typecheck` — `vue-tsc`/`tsc` across the library, playground and samples (they consume the library's public types).
- `pnpm build:lib` — library build. Every `@a2ui/web_core` entry point the library imports must be listed in `external` in `packages/vue-renderer/vite.config.ts`, or a second copy of web_core is bundled.

## Notes

- The library speaks A2UI 1.0 only; `A2uiClient` (`packages/vue-renderer/src/core/client.ts`) is the single place that talks to web_core's `MessageProcessor`.
- On Windows, run shell commands with PowerShell; `bash` resolves to WSL here.
