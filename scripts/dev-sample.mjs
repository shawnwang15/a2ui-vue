import { spawn, spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import readline from 'node:readline'
import { fileURLToPath } from 'node:url'

const SCRIPT_PATH = fileURLToPath(import.meta.url)
const ROOT_DIR = path.resolve(path.dirname(SCRIPT_PATH), '..')

/**
 * Declarative registry of workspace sample projects.
 *
 * - Set `agent: null` when the sample is pure frontend and needs no backend agent.
 * - Set `agent: { ... }` when the sample depends on an A2A agent service; the
 *   launcher checks whether the agent is already running before starting it.
 */
export const SAMPLES = {
  gallery: {
    name: 'gallery',
    clientFilter: 'vue-gallery',
    clientScript: 'dev',
    agent: null,
  },
  restaurant: {
    name: 'restaurant',
    clientFilter: 'vue-restaurant',
    clientScript: 'dev',
    agent: {
      filter: '@a2ui/agent-restaurant-finder',
      script: 'dev',
      envDir: 'samples/agent/restaurant_finder',
      defaultHost: 'localhost',
      defaultPort: 10002,
      healthPaths: ['/.well-known/agent-card.json', '/.well-known/agent.json'],
    },
  },
}

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]', '0.0.0.0', '::'])

function log(message) {
  console.log(`[dev-sample] ${message}`)
}

function logError(message) {
  console.error(`[dev-sample] ${message}`)
}

/** Minimal `.env` reader so `HOST` / `PORT` in an agent directory are respected without extra dependencies. */
export function parseDotEnv(envFilePath) {
  if (!existsSync(envFilePath)) {
    return {}
  }
  const result = {}
  const content = readFileSync(envFilePath, 'utf8')
  for (const rawLine of content.split(/\r?\n/)) {
    const trimmed = rawLine.trim()
    if (!trimmed || trimmed.startsWith('#')) {
      continue
    }
    const normalized = trimmed.startsWith('export ') ? trimmed.slice(7).trim() : trimmed
    const match = /^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(normalized)
    if (!match) {
      continue
    }
    const [, key, rawValue] = match
    let value = rawValue.trim()
    if (
      (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
      (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
    ) {
      value = value.slice(1, -1)
    } else {
      const commentIndex = value.indexOf(' #')
      if (commentIndex !== -1) {
        value = value.slice(0, commentIndex).trim()
      }
    }
    result[key] = value
  }
  return result
}

function formatHostForUrl(host) {
  if (host.includes(':') && !host.startsWith('[')) {
    return `[${host}]`
  }
  return host
}

function toConnectableHost(host) {
  const bare = host.replace(/^\[|\]$/g, '')
  if (bare === '0.0.0.0' || bare === '::') {
    return 'localhost'
  }
  return bare
}

/**
 * Resolves where the sample expects its agent to run.
 * Priority: `VITE_AGENT_URL` (when absolute) -> `A2A_AGENT_URL` -> `HOST`/`PORT` env -> agent `.env` -> defaults.
 */
export function resolveAgentEndpoint(agentConfig, env = process.env) {
  const explicitUrl = [env.VITE_AGENT_URL, env.A2A_AGENT_URL]
    .map((candidate) => candidate?.trim())
    .find((candidate) => candidate && /^https?:\/\//i.test(candidate))

  if (explicitUrl) {
    const parsed = new URL(explicitUrl)
    const rawHost = parsed.hostname
    const port = Number(parsed.port) || (parsed.protocol === 'https:' ? 443 : 80)
    const probeHost = toConnectableHost(rawHost)
    const probeOrigin = `${parsed.protocol}//${formatHostForUrl(probeHost)}:${port}`
    const isLocal = parsed.protocol === 'http:' && LOCAL_HOSTS.has(rawHost.toLowerCase())
    return {
      probeOrigin,
      probeHost,
      bindHost: rawHost.replace(/^\[|\]$/g, ''),
      port,
      isLocal,
    }
  }

  const dotEnv = agentConfig.envDir ? parseDotEnv(path.resolve(ROOT_DIR, agentConfig.envDir, '.env')) : {}
  const bindHost = (env.HOST?.trim() || dotEnv.HOST?.trim() || agentConfig.defaultHost).replace(/^\[|\]$/g, '')
  const port = Number(env.PORT?.trim() || dotEnv.PORT?.trim() || agentConfig.defaultPort)
  const probeHost = toConnectableHost(bindHost)
  const probeOrigin = `http://${formatHostForUrl(probeHost)}:${port}`
  const isLocal = LOCAL_HOSTS.has(bindHost.toLowerCase())

  return {
    probeOrigin,
    probeHost,
    bindHost,
    port,
    isLocal,
  }
}

async function probeAgentCard(probeOrigin, healthPaths, timeoutMs = 1500) {
  let httpStatus = null
  for (const healthPath of healthPaths) {
    const url = new URL(healthPath.replace(/^\/+/, ''), `${probeOrigin}/`)
    try {
      const response = await fetch(url, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(timeoutMs),
      })
      if (response.ok) {
        const card = await response.json().catch(() => null)
        if (card && typeof card === 'object') {
          return {
            state: 'running',
            agentName: typeof card.name === 'string' ? card.name : null,
            cardUrl: url.href,
          }
        }
      }
      httpStatus = response.status
    } catch {
      // Connection refused or timed out; continue checking remaining paths.
    }
  }
  return httpStatus !== null ? { state: 'http_non_agent', httpStatus } : { state: 'unreachable' }
}

function checkTcpOpen(host, port, timeoutMs = 800) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port, autoSelectFamily: true })
    let settled = false
    const finish = (open) => {
      if (settled) {
        return
      }
      settled = true
      socket.destroy()
      resolve(open)
    }
    socket.setTimeout(timeoutMs)
    socket.once('connect', () => finish(true))
    socket.once('timeout', () => finish(false))
    socket.once('error', () => finish(false))
  })
}

/**
 * Checks whether the target agent service is already running.
 * Returns `{ state: 'running' | 'stopped' | 'port_occupied', ... }`.
 */
export async function checkAgentStatus(endpoint, healthPaths, timeoutMs = 1500) {
  const firstProbe = await probeAgentCard(endpoint.probeOrigin, healthPaths, timeoutMs)
  if (firstProbe.state === 'running') {
    return firstProbe
  }
  if (firstProbe.state === 'http_non_agent') {
    return {
      state: 'port_occupied',
      reason: `HTTP service responded with status ${firstProbe.httpStatus}, but no A2A agent card was found`,
    }
  }

  if (endpoint.isLocal && (await checkTcpOpen(endpoint.probeHost, endpoint.port))) {
    // Re-probe once in case the agent finished binding right after the initial HTTP attempt.
    const secondProbe = await probeAgentCard(endpoint.probeOrigin, healthPaths, timeoutMs)
    if (secondProbe.state === 'running') {
      return secondProbe
    }
    return {
      state: 'port_occupied',
      reason: `TCP port ${endpoint.port} is already occupied by a non-A2A service`,
    }
  }

  return { state: 'stopped' }
}

function resolvePnpmCommand() {
  const npmExecPath = process.env.npm_execpath
  if (npmExecPath && /^pnpm(\.|$)/i.test(path.basename(npmExecPath)) && existsSync(npmExecPath)) {
    const ext = path.extname(npmExecPath).toLowerCase()
    if (ext === '.js' || ext === '.cjs' || ext === '.mjs') {
      return { command: process.execPath, prefixArgs: [npmExecPath], shell: false }
    }
    if (ext !== '.cmd' && ext !== '.bat' && ext !== '.ps1') {
      return { command: npmExecPath, prefixArgs: [], shell: false }
    }
  }
  return { command: 'pnpm', prefixArgs: [], shell: process.platform === 'win32' }
}

function pipePrefixedLines(stream, prefix, writer) {
  if (!stream) {
    return
  }
  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity })
  rl.on('line', (line) => {
    writer.write(`${prefix}${line}\n`)
  })
}

function killProcessTree(child) {
  if (!child || child.exitCode !== null || !child.pid) {
    return
  }
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' })
    return
  }
  try {
    process.kill(-child.pid, 'SIGTERM')
  } catch {
    try {
      child.kill('SIGTERM')
    } catch {
      // Process already exited.
    }
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function waitForAgentReady(agentChild, endpoint, healthPaths, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs
  let earlyExit = null
  const onExit = (code, signal) => {
    earlyExit = { code, signal }
  }
  agentChild.once('exit', onExit)

  try {
    while (Date.now() < deadline) {
      if (earlyExit) {
        throw new Error(
          `Agent process exited before becoming ready (code=${earlyExit.code ?? 'null'}, signal=${earlyExit.signal ?? 'null'}).`,
        )
      }
      const probe = await probeAgentCard(endpoint.probeOrigin, healthPaths, 1200)
      if (probe.state === 'running') {
        return probe
      }
      await sleep(300)
    }
    throw new Error(`Timed out after ${timeoutMs}ms waiting for agent at ${endpoint.probeOrigin}.`)
  } finally {
    agentChild.removeListener('exit', onExit)
  }
}

function startAgentProcess(agentConfig, endpoint) {
  const pnpm = resolvePnpmCommand()
  const args = [...pnpm.prefixArgs, '--filter', agentConfig.filter, 'run', agentConfig.script]
  const child = spawn(pnpm.command, args, {
    cwd: ROOT_DIR,
    shell: pnpm.shell,
    detached: process.platform !== 'win32',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      ...process.env,
      HOST: endpoint.bindHost,
      PORT: String(endpoint.port),
      ...(process.stdout.isTTY && !process.env.NO_COLOR ? { FORCE_COLOR: '1' } : {}),
    },
  })
  pipePrefixedLines(child.stdout, '[agent] ', process.stdout)
  pipePrefixedLines(child.stderr, '[agent] ', process.stderr)
  return child
}

function startClientProcess(sample, extraArgs, extraEnv) {
  const pnpm = resolvePnpmCommand()
  const normalizedExtra = extraArgs[0] === '--' ? extraArgs.slice(1) : extraArgs
  const args = [
    ...pnpm.prefixArgs,
    '--filter',
    sample.clientFilter,
    'run',
    sample.clientScript,
    ...normalizedExtra,
  ]
  return spawn(pnpm.command, args, {
    cwd: ROOT_DIR,
    shell: pnpm.shell,
    stdio: 'inherit',
    env: {
      ...process.env,
      ...extraEnv,
    },
  })
}

async function runCli(argv = process.argv.slice(2)) {
  const sampleKey = argv[0]
  const extraArgs = argv.slice(1)
  const available = Object.keys(SAMPLES).join(', ')

  if (!sampleKey || sampleKey === '--help' || sampleKey === '-h') {
    log(`Usage: node scripts/dev-sample.mjs <sample> [...viteArgs]`)
    log(`Available samples: ${available}`)
    process.exit(sampleKey ? 0 : 1)
  }

  const sample = SAMPLES[sampleKey]
  if (!sample) {
    logError(`Unknown sample "${sampleKey}". Available samples: ${available}`)
    process.exit(1)
  }

  let spawnedAgent = null
  let clientChild = null
  let shuttingDown = false

  const cleanup = () => {
    if (shuttingDown) {
      return
    }
    shuttingDown = true
    killProcessTree(clientChild)
    if (spawnedAgent) {
      log(`Stopping agent service (${sample.agent.filter})...`)
      killProcessTree(spawnedAgent)
    }
  }

  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
    process.on(signal, () => {
      cleanup()
      process.exit(0)
    })
  }
  process.on('exit', () => {
    cleanup()
  })

  const clientExtraEnv = {}

  // Step 1: Check whether this sample requires an agent service.
  if (!sample.agent) {
    log(`Sample "${sample.name}" (${sample.clientFilter}) does not require an agent service.`)
  } else {
    const endpoint = resolveAgentEndpoint(sample.agent)
    if (!process.env.A2A_AGENT_URL && !process.env.VITE_AGENT_URL) {
      clientExtraEnv.A2A_AGENT_URL = endpoint.probeOrigin
    }

    log(
      `Sample "${sample.name}" (${sample.clientFilter}) requires agent service (${sample.agent.filter}) at ${endpoint.probeOrigin}.`,
    )

    // Step 2: Check whether the agent service is already running.
    const status = await checkAgentStatus(endpoint, sample.agent.healthPaths)
    if (status.state === 'running') {
      const label = status.agentName ? ` "${status.agentName}"` : ''
      log(`Agent service${label} is already running at ${endpoint.probeOrigin}. Reusing existing service.`)
    } else if (status.state === 'port_occupied') {
      logError(
        `Cannot start agent at ${endpoint.probeOrigin}: ${status.reason}. Stop the conflicting process or set A2A_AGENT_URL / PORT.`,
      )
      process.exit(1)
    } else if (!endpoint.isLocal) {
      logError(`Remote agent at ${endpoint.probeOrigin} is not reachable and cannot be started locally.`)
      process.exit(1)
    } else {
      // Step 3: Start the agent service and wait until it is ready.
      log(`Agent service is not running. Starting ${sample.agent.filter}...`)
      spawnedAgent = startAgentProcess(sample.agent, endpoint)
      spawnedAgent.on('error', (error) => {
        if (!shuttingDown) {
          logError(`Failed to spawn agent process: ${error.message}`)
        }
      })

      try {
        const ready = await waitForAgentReady(spawnedAgent, endpoint, sample.agent.healthPaths)
        const label = ready.agentName ? ` "${ready.agentName}"` : ''
        log(`Agent service${label} is ready at ${endpoint.probeOrigin}.`)
      } catch (error) {
        logError(error instanceof Error ? error.message : String(error))
        cleanup()
        process.exit(1)
      }

      spawnedAgent.on('exit', (code, signal) => {
        if (!shuttingDown) {
          logError(
            `Spawned agent service exited unexpectedly (code=${code ?? 'null'}, signal=${signal ?? 'null'}).`,
          )
        }
      })
    }
  }

  // Step 4: Launch the sample frontend dev server.
  log(`Starting sample "${sample.name}" (${sample.clientFilter})...`)
  clientChild = startClientProcess(sample, extraArgs, clientExtraEnv)
  clientChild.on('error', (error) => {
    logError(`Failed to start sample "${sample.name}": ${error.message}`)
    cleanup()
    process.exit(1)
  })
  clientChild.on('exit', (code) => {
    cleanup()
    process.exit(code ?? 0)
  })
}

const isEntrypoint = process.argv[1] && path.resolve(process.argv[1]) === SCRIPT_PATH
if (isEntrypoint) {
  void runCli()
}
