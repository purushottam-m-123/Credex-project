import test from 'node:test'
import assert from 'node:assert/strict'
import { z } from 'zod'

const parsedWorkloadSchema = z.object({
  name:z.string().max(120).optional(),
  provider:z.enum(['OpenAI','Anthropic','Google Gemini','Mistral','DeepSeek','Groq','Together']).optional(),
  model:z.string().max(120).optional(),
  requests:z.number().finite().min(1).max(100000000).optional(),
  inputTokens:z.number().finite().min(0).max(1000000).optional(),
  outputTokens:z.number().finite().min(0).max(1000000).optional(),
  taskType:z.enum(['Customer Support','Summarization','Classification','Content Generation','Code Generation','Extraction','Other']).optional(),
  quality:z.enum(['Budget Friendly','Balanced','High Quality','Frontier Models Only']).optional(),
  inferredFields:z.array(z.string()).default([]),
})

test('accepts valid structured LLM JSON', () => {
  const result = parsedWorkloadSchema.safeParse({ name:'Support bot', provider:'OpenAI', model:'GPT-4.1', requests:100000, inputTokens:1000, outputTokens:500, taskType:'Customer Support', quality:'Balanced', inferredFields:['model'] })
  assert.equal(result.success, true)
})

test('rejects malformed or invalid structured LLM JSON', () => {
  assert.equal(parsedWorkloadSchema.safeParse({ provider:'Unknown', requests:-10 }).success, false)
  assert.equal(parsedWorkloadSchema.safeParse('{not-json').success, false)
})
