/// <reference types="node" />
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Where the agent runs. The shell talks to it under `/a2a`, which keeps the two
// on one origin in development; no CORS setup is needed on either side.
const agentUrl = process.env.A2A_AGENT_URL ?? 'http://localhost:10002'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 4001,
    proxy: {
      '/a2a': {
        target: agentUrl,
        rewrite: (path) => path.replace(/^\/a2a/, ''),
      },
    },
  },
})
