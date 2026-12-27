import { z } from 'zod'
export const reportCreateSchema = z.object({
  analysisId: z.string().uuid().optional(),
  analysis: z.record(z.string(), z.any()).optional(),
  public: z.boolean().default(true),
  expiresAt: z.string().datetime().optional(),
}).refine((value) => value.analysisId || value.analysis, 'A stored analysis or analysis snapshot is required.')

export const leadSchema = z.object({
  email: z.string().email().max(254),
  name: z.string().trim().max(120).optional(),
  company: z.string().trim().max(160).optional(),
  role: z.string().trim().max(120).optional(),
  monthlySpendBand: z.enum(['Under $500','$500-$2,000','$2,000-$10,000','$10,000+']).optional(),
  reportReference: z.string().max(200).optional(),
  consent: z.boolean().refine((value) => value === true, 'Consent is required.'),
}).strict()
