// @vitest-environment jsdom
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, h, nextTick } from 'vue'
import { basicCatalog } from '@a2ui/web_core/v1_0'
import { A2uiSurface, createA2ui, useA2ui, type A2uiContext, type A2uiInboundPayload } from '../src/index'

const EXPECTED_COUNT = 43

function officialExamplesDir(): string {
  const candidates = [
    path.resolve(process.cwd(), '../../samples/client/gallery/src/official-v1'),
    path.resolve(process.cwd(), 'samples/client/gallery/src/official-v1'),
  ]
  const found = candidates.find((dir) => existsSync(dir))
  if (!found) {
    throw new Error(`Official examples not found. Looked in:\n${candidates.join('\n')}`)
  }
  return found
}

const EXAMPLES_DIR = officialExamplesDir()

interface OfficialExample {
  readonly name?: string
  readonly description?: string
  readonly messages: unknown
}

function loadOfficialExamples(): { file: string; example: OfficialExample }[] {
  return readdirSync(EXAMPLES_DIR)
    .filter((file) => file.endsWith('.json'))
    .sort((left, right) => left.localeCompare(right))
    .map((file) => ({
      file,
      example: JSON.parse(readFileSync(path.join(EXAMPLES_DIR, file), 'utf8')) as OfficialExample,
    }))
}

async function settle() {
  for (let i = 0; i < 4; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0))
    await nextTick()
  }
}

let app: ReturnType<typeof createApp> | undefined

afterEach(() => {
  app?.unmount()
  app = undefined
  document.body.innerHTML = ''
})

function mount() {
  let context!: A2uiContext
  const Root = {
    setup() {
      context = useA2ui()
      return () =>
        h(
          'main',
          context.surfaces.value.map((surface) => h(A2uiSurface, { key: surface.id, surfaceId: surface.id })),
        )
    },
  }
  const container = document.createElement('div')
  document.body.appendChild(container)
  app = createApp(Root)
  app.use(createA2ui({ catalogs: [basicCatalog] }))
  app.mount(container)
  return context.client
}

const officialExamples = loadOfficialExamples()

describe('official Basic Catalog v1.0 examples', () => {
  it(`ships the ${EXPECTED_COUNT} examples copied from google/A2UI`, () => {
    expect(officialExamples).toHaveLength(EXPECTED_COUNT)
    expect(officialExamples.filter(({ file }) => file.startsWith('scaffold-'))).toHaveLength(7)
  })

  it.each(officialExamples)('renders $file without rejected messages', async ({ example }) => {
    const client = mount()
    expect(client.processMessages(example as A2uiInboundPayload)).toEqual([])
    expect(client.getSurfaces().size).toBeGreaterThan(0)

    await settle()

    const surfaces = [...document.querySelectorAll('.a2ui-surface')]
    expect(surfaces.length).toBe(client.getSurfaces().size)
    for (const surface of surfaces) {
      expect(surface.childElementCount).toBeGreaterThan(0)
    }
  })
})
