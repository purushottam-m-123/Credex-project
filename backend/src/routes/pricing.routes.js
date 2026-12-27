import { Router } from 'express'
import { memoryRepository } from '../services/repository.service.js'

export const pricingRoutes = Router()

pricingRoutes.get('/providers', async (req, res, next) => {
  try {
    const models = await memoryRepository.getPricing(req.query)
    const providers = [...new Set(models.map((item) => item.provider))].map((name) => ({
      name,
      models: models.filter((item) => item.provider === name).map((item) => ({ id: item.modelId, name: item.displayName })),
    }))
    res.json({ success: true, providers, dataStatus: 'DEMO', dataLabel: 'DEMO catalog - pricing metadata is not verified live pricing' })
  } catch (error) { next(error) }
})

pricingRoutes.get('/models', async (req, res, next) => {
  try {
    const items = await memoryRepository.getPricing(req.query)
    res.json({ success: true, items, providers: [...new Set(items.map((item) => item.provider))], dataStatus: 'DEMO' })
  } catch (error) { next(error) }
})

pricingRoutes.get('/models/:modelId', async (req, res, next) => {
  try {
    const items = await memoryRepository.getPricing()
    const item = items.find((row) => row.modelId === req.params.modelId)
    if (!item) return res.status(404).json({ success: false, code: 'MODEL_NOT_FOUND', message: 'Model pricing metadata was not found.' })
    res.json({ success: true, item })
  } catch (error) { next(error) }
})
