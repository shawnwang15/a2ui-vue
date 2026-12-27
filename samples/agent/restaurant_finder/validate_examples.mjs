// Checks every stored example the way a renderer holding the basic catalog would.
import { readdirSync, readFileSync } from 'node:fs'
import { validatePayload } from '@a2ui/agent'
import { basicCatalog } from '@a2ui/web_core/v1_0'

const directory = new URL('./examples/1.0/', import.meta.url)
let failed = false

for (const file of readdirSync(directory).sort()) {
  if (!file.endsWith('.json')) {
    continue
  }
  try {
    validatePayload([basicCatalog], JSON.parse(readFileSync(new URL(file, directory), 'utf8')))
    console.log(`ok    ${file}`)
  } catch (error) {
    failed = true
    console.log(`FAIL  ${file}\n      ${error.message}`)
  }
}

process.exit(failed ? 1 : 0)
