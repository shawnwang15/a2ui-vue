import { fileURLToPath } from 'node:url'
import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { answer } from './conversation'
import { createAgentCard, handleRequest } from './server'

const HOST = process.env['HOST'] ?? 'localhost'
const PORT = Number(process.env['PORT'] ?? 10002)
const BASE_URL = `http://${HOST}:${PORT}`

const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))
// The restaurant photos the data model links to.
app.use('/static', express.static(fileURLToPath(new URL('../images/', import.meta.url))))
app.get('/.well-known/agent-card.json', (_request, response) => response.json(createAgentCard()))
app.post('/', (request, response) => void handleRequest(request, response, answer))

app.listen(PORT, HOST, () => {
  console.log(`Restaurant finder agent listening on ${BASE_URL}`)
  console.log(`Agent card: ${BASE_URL}/.well-known/agent-card.json`)
})
