#!/usr/bin/env node
/**
 * Copies the official A2UI 1.0 Basic Catalog examples into the gallery sample.
 *
 * Usage:
 *   node scripts/sync-official-examples.mjs
 *   node scripts/sync-official-examples.mjs --commit <sha>
 *
 * The destination keeps the upstream JSON unchanged so later syncs stay a
 * straight copy. Gallery and playground load every `*.json` file in that folder.
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DEST_DIR = path.join(ROOT_DIR, 'samples/client/gallery/src/official-v1')
const REPO = 'google/A2UI'
const EXAMPLES_PATH = 'catalogs/basic/v1/examples'
/** Pin so a later `main` change cannot silently rewrite the gallery. */
const DEFAULT_COMMIT = 'dcc9f1820f6daacb2b8cd78ef2aa630c7f517651'
const USER_AGENT = 'a2ui-vue-sync-official-examples'

function parseCommit(argv) {
  const flag = argv.indexOf('--commit')
  if (flag === -1) {
    return process.env.A2UI_EXAMPLES_COMMIT?.trim() || DEFAULT_COMMIT
  }
  const value = argv[flag + 1]?.trim()
  if (!value) {
    throw new Error('Pass a commit SHA after --commit.')
  }
  return value
}

async function fetchOk(url, headers) {
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT, ...headers } })
  if (!response.ok) {
    throw new Error(`${url} -> HTTP ${response.status}`)
  }
  return response
}

async function listExampleFiles(commit) {
  const url = `https://api.github.com/repos/${REPO}/contents/${EXAMPLES_PATH}?ref=${commit}`
  const listing = await (await fetchOk(url, { Accept: 'application/vnd.github+json' })).json()
  if (!Array.isArray(listing)) {
    throw new Error(`Unexpected GitHub listing for ${EXAMPLES_PATH} at ${commit}`)
  }
  return listing
    .filter((entry) => entry?.type === 'file' && typeof entry.name === 'string' && entry.name.endsWith('.json'))
    .map((entry) => entry.name)
    .sort((left, right) => left.localeCompare(right))
}

async function downloadExample(commit, name) {
  const url = `https://raw.githubusercontent.com/${REPO}/${commit}/${EXAMPLES_PATH}/${name}`
  const text = await (await fetchOk(url)).text()
  JSON.parse(text)
  return text
}

async function writeIfChanged(filePath, contents) {
  try {
    const previous = await readFile(filePath, 'utf8')
    if (previous === contents) {
      return false
    }
  } catch {
    // First write.
  }
  await writeFile(filePath, contents)
  return true
}

function sourceNote(commit, files) {
  return `# Official Basic Catalog v1.0 examples

These JSON files are copied unchanged from [\`${REPO}\`](https://github.com/${REPO})
at commit \`${commit}\`, path \`${EXAMPLES_PATH}\`.

Refresh them with:

\`\`\`bash
pnpm sync:official-examples
\`\`\`

Synced files (${files.length}):

${files.map((name) => `- \`${name}\``).join('\n')}
`
}

async function main() {
  const commit = parseCommit(process.argv.slice(2))
  const files = await listExampleFiles(commit)
  if (files.length === 0) {
    throw new Error(`No JSON examples found in ${REPO}@${commit}:${EXAMPLES_PATH}`)
  }

  await mkdir(DEST_DIR, { recursive: true })
  const existing = (await readdir(DEST_DIR)).filter((name) => name.endsWith('.json'))
  for (const name of existing) {
    if (!files.includes(name)) {
      await rm(path.join(DEST_DIR, name))
      console.log(`removed ${name}`)
    }
  }

  let written = 0
  for (const name of files) {
    const contents = await downloadExample(commit, name)
    if (await writeIfChanged(path.join(DEST_DIR, name), contents)) {
      written += 1
    }
    console.log(name)
  }

  await writeIfChanged(path.join(DEST_DIR, 'SOURCE.md'), sourceNote(commit, files))
  console.log(`Synced ${files.length} official examples from ${REPO}@${commit} (${written} updated).`)
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
