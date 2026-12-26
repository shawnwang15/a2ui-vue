import { officialCoffeeMessages, officialIncrementalMessages } from './builders'

const modules = import.meta.glob<{ default: { messages?: unknown[] } }>([
  '../../../../samples/client/gallery/src/official-v1/*.json',
  '!../../../../samples/client/gallery/src/official-v1/coffee-order.json',
  '!../../../../samples/client/gallery/src/official-v1/scaffold-incremental.json',
])

// The two localized demos already import these JSON files. Reuse them for the originals.
export const officialExamples = [
  { id: 'coffee-order', load: officialCoffeeMessages },
  { id: 'scaffold-incremental', load: officialIncrementalMessages },
  ...Object.entries(modules).map(([path, load]) => ({
    id: path
      .split('/')
      .pop()!
      .replace(/\.json$/, ''),
    load: async () => {
      const file = (await load()).default
      return file.messages ?? file
    },
  })),
].sort((a, b) => a.id.localeCompare(b.id))
