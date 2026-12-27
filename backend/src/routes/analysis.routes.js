import { Router } from 'express'
import { z } from 'zod'
import { validate } from '../middleware/validate.js'
import { analyzeSchema } from '../validators/workload.validator.js'
import { memoryRepository } from '../services/repository.service.js'
import { aggregateAnalysis } from '../services/costEngine.service.js'

export const analysisRoutes = Router()
analysisRoutes.post('/', validate(analyzeSchema), async (req, res, next) => {
  try {
    const catalog = await memoryRepository.getPricing()
    const lookup = (provider, model) => catalog.find((item) => {
      const providerMatch = item.provider.toLowerCase().includes(String(provider).toLowerCase())
      const modelMatch = item.modelId.toLowerCase() === String(model).toLowerCase() ||
        item.displayName.toLowerCase() === String(model).toLowerCase()
      return providerMatch && modelMatch
    })
    const result = aggregateAnalysis(req.body.workloads, lookup)
    const payload = {
      isMock: true,
      reportDate: new Date().toISOString(),
      summary: {
        currentMonthly: result.currentMonthly,
        optimizedMonthly: result.optimizedMonthly,
        monthlySavings: result.monthlySavings,
        annualSavings: result.annualSavings,
        savingsPercent: result.savingsPercentage,
      },
      chart: [{ name: 'Monthly spend', current: result.currentMonthly, optimized: result.optimizedMonthly }],
      workloads: result.breakdown.map(({ workload, costs }) => ({
        name: workload.name,
        provider: workload.provider,
        model: workload.model,
        requests: workload.requests,
        inputTokens: workload.inputTokens,
        outputTokens: workload.outputTokens,
        currentCost: costs.currentMonthlyCost,
        optimizedCost: costs.optimizedMonthlyCost,
        opportunities: [
          workload.cacheableInput > 0 ? 'Prompt caching' : null,
          workload.batchPercentage > 0 ? 'Batch processing' : null,
          'Model switching',
        ].filter(Boolean),
      })),
      models: result.breakdown.map(({ workload, pricing, costs }) => ({
        model: workload.model,
        provider: workload.provider,
        cost: costs.currentMonthlyCost,
        difference: 0,
        quality: workload.quality,
        recommendation: 'Current Model',
        status: 'current',
      })),
      opportunities: [
        { type: 'model', title: 'Model Switching', explanation: 'Compare the current model against catalog alternatives in the Model Explorer.', impact: 'Not quantified', confidence: 'Needs validation', assumptions: 'Quality and provider compatibility must be verified.' },
        { type: 'cache', title: 'Prompt Caching', explanation: 'Caching is not assumed unless cache eligibility and cached pricing are supplied.', impact: 'Not quantified', confidence: 'Conditional', assumptions: 'Applicable cached input percentage is user-supplied.' },
        { type: 'batch', title: 'Batch Processing', explanation: 'Batch savings are not assumed unless batch eligibility and verified discounts are supplied.', impact: 'Not quantified', confidence: 'Conditional', assumptions: 'Latency and provider support must be acceptable.' },
      ],
      pricing: {
        source: 'Development DEMO catalog',
        updatedAt: 'Not supplied',
        inputPerMillion: null,
        outputPerMillion: null,
        cache: 'Cached input discounts are not verified.',
        batch: 'Batch discounts are not verified.',
      },
      dataQuality: {
        status: 'DEMO',
        missingVerifiedPricing: true,
        pricingLive: false,
      },
    }
    const saved = await memoryRepository.saveAnalysis(req.workspaceId, payload)
    res.status(201).json({ success: true, analysisId: saved.id, ...payload })
  } catch (error) { next(error) }
})
