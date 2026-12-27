import { Router } from 'express'
import { z } from 'zod'
import { validate } from '../middleware/validate.js'
import { env } from '../config/env.js'
import crypto from 'node:crypto'

export const intakeRoutes = Router()
const parseSchema = z.object({ description: z.string().trim().min(10).max(5000) }).strict()
const llmInputSchema = z.object({
  name: z.string().max(120).optional(),
  provider: z.enum(['OpenAI','Anthropic','Google Gemini','Mistral','DeepSeek','Groq','Together']).optional(),
  model: z.string().max(120).optional(),
  requests: z.number().finite().min(1).max(100000000).optional(),
  inputTokens: z.number().finite().min(0).max(1000000).optional(),
  outputTokens: z.number().finite().min(0).max(1000000).optional(),
  taskType: z.enum(['Customer Support','Summarization','Classification','Content Generation','Code Generation','Extraction','Other']).optional(),
  quality: z.enum(['Budget Friendly','Balanced','High Quality','Frontier Models Only']).optional(),
  repeatedPrompt: z.number().finite().min(0).max(100).optional(),
  cacheableInput: z.number().finite().min(0).max(100).optional(),
  batchPercentage: z.number().finite().min(0).max(100).optional(),
  inferredFields: z.array(z.string()).default([]),
})

const usageByDay = new Map()
const getDailyCost = () => usageByDay.get(new Date().toISOString().slice(0,10)) || 0
intakeRoutes.post('/parse', validate(parseSchema), async (req, res) => {
  if (!env.llmApiKey || !env.llmApiUrl) {
    return res.status(503).json({
      success: false,
      code: 'LLM_PARSER_UNAVAILABLE',
      message: 'Natural-language parsing is unavailable because server LLM credentials are not configured.',
    })
  }
  if (getDailyCost() >= 5) {
    return res.status(429).json({ success:false, code:'LLM_DAILY_CAP_REACHED', message:'The $5 daily LLM spending limit was reached. Use manual structured input.' })
  }
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)
  try {
    const response = await fetch(env.llmApiUrl, {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':`Bearer ${env.llmApiKey}` },
      body:JSON.stringify({
        model:process.env.LLM_MODEL || 'gpt-4o-mini',
        response_format:{type:'json_object'},
        messages:[
          { role:'system', content:'Extract AI workload fields as JSON. Never calculate costs or invent unavailable values. Mark fields as inferred by including their names in inferredFields.' },
          { role:'user', content:req.body.description },
        ],
        temperature:0,
      }),
      signal:controller.signal,
    })
    if (!response.ok) throw new Error(`LLM provider returned ${response.status}`)
    const providerResponse = await response.json()
    let parsed
    try { parsed = JSON.parse(providerResponse.choices?.[0]?.message?.content || '{}') } catch { throw new Error('Malformed LLM JSON') }
    const validated = llmInputSchema.safeParse(parsed)
    if (!validated.success) return res.status(422).json({ success:false, code:'LLM_OUTPUT_INVALID', message:'The LLM returned incomplete or invalid structured data. Use manual input.', details:validated.error.issues })
    const usage = providerResponse.usage?.total_tokens || 0
    const estimatedCost = usage * 0.00000015
    const day = new Date().toISOString().slice(0,10)
    usageByDay.set(day, getDailyCost() + estimatedCost)
    res.json({ success:true, parsed:validated.data, inferredFields:validated.data.inferredFields, spendingCapStatus:{dailyLimitUsd:5,estimatedAdditionalUsd:estimatedCost} })
  } catch (error) {
    const code = error.name === 'AbortError' ? 'LLM_TIMEOUT' : 'LLM_REQUEST_FAILED'
    res.status(502).json({ success:false, code, message:'The LLM parser could not complete. Continue with structured input.' })
  } finally {
    clearTimeout(timeout)
  }
})
