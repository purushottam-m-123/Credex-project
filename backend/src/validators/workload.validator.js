import { z } from 'zod'

const numericInteger = z.coerce.number().finite().nonnegative()
export const workloadCreateSchema = z.object({
  name: z.string().trim().min(1).max(120),
  provider: z.string().trim().min(1).max(80),
  model: z.string().trim().min(1).max(120),
  requests: numericInteger.min(1).max(100000000),
  inputTokens: numericInteger.min(0).max(1000000),
  outputTokens: numericInteger.min(0).max(1000000),
  taskType: z.enum(['Customer Support','Summarization','Classification','Content Generation','Code Generation','Extraction','Other']).default('Other'),
  quality: z.enum(['Budget Friendly','Balanced','High Quality','Frontier Models Only']).default('Balanced'),
  repeatedPrompt: z.coerce.number().finite().min(0).max(100).default(0),
  cacheableInput: z.coerce.number().finite().min(0).max(100).default(0),
  batchPercentage: z.coerce.number().finite().min(0).max(100).default(0),
  projectName: z.string().trim().max(120).optional(),
  teamName: z.string().trim().max(120).optional(),
  environment: z.enum(['Development','Staging','Production']).default('Production'),
  tags: z.array(z.string().trim().max(40)).max(20).default([]),
  description: z.string().trim().max(2000).optional(),
}).strict()

export const workloadUpdateSchema = workloadCreateSchema.partial()
export const analyzeSchema = z.object({
  workloads: z.array(workloadCreateSchema).min(1).max(50),
}).strict()
