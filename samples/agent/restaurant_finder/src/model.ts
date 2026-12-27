export interface ChatTurn {
  readonly role: 'user' | 'assistant'
  readonly content: string
}

function getApiKey(): string | undefined {
  const key = process.env['LLM_API_KEY']?.trim()
  return key ? key : undefined
}

/** Whether a model is configured. Without one the agent answers from its stored examples. */
export function hasModel(): boolean {
  return Boolean(getApiKey())
}

/** One chat completion from an OpenAI-compatible endpoint. */
export async function complete(systemPrompt: string, input: string | readonly ChatTurn[]): Promise<string> {
  const apiKey = getApiKey()
  const baseUrl = process.env['LLM_BASE_URL'] ?? 'https://api.openai.com/v1'
  const model = process.env['LLM_MODEL'] ?? 'gpt-4.1-mini'
  const turns: readonly ChatTurn[] = typeof input === 'string' ? [{ role: 'user', content: input }] : input

  const response = await fetch(`${baseUrl.replace(/\/+$/, '')}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      messages: [{ role: 'system', content: systemPrompt }, ...turns],
    }),
  })
  if (!response.ok) {
    throw new Error(`The model answered ${response.status}: ${await response.text()}`)
  }
  const body = (await response.json()) as { choices?: { message?: { content?: unknown } }[] }
  const content = body.choices?.[0]?.message?.content
  if (typeof content !== 'string') {
    throw new Error('The model sent no text.')
  }
  return content
}
