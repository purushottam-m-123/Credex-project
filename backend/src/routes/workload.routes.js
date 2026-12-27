import { Router } from 'express'
import crypto from 'node:crypto'
import { memoryRepository } from '../services/repository.service.js'
import { validate } from '../middleware/validate.js'
import { workloadCreateSchema, workloadUpdateSchema } from '../validators/workload.validator.js'

export const workloadRoutes = Router()

workloadRoutes.get('/', async (req, res, next) => {
  try {
    const result = await memoryRepository.listWorkloads(req.workspaceId, req.query)
    res.json({ success: true, ...result })
  } catch (error) { next(error) }
})
workloadRoutes.post('/', validate(workloadCreateSchema), async (req, res, next) => {
  try {
    const item = await memoryRepository.createWorkload(req.workspaceId, req.body)
    res.status(201).json({ success: true, item })
  } catch (error) { next(error) }
})
workloadRoutes.get('/:id', async (req, res, next) => {
  try {
    const item = await memoryRepository.getWorkload(req.workspaceId, req.params.id)
    if (!item) return res.status(404).json({ success: false, code: 'WORKLOAD_NOT_FOUND', message: 'Workload not found.' })
    res.json({ success: true, item })
  } catch (error) { next(error) }
})
workloadRoutes.patch('/:id', validate(workloadUpdateSchema), async (req, res, next) => {
  try {
    const item = await memoryRepository.updateWorkload(req.workspaceId, req.params.id, req.body)
    if (!item) return res.status(404).json({ success: false, code: 'WORKLOAD_NOT_FOUND', message: 'Workload not found.' })
    res.json({ success: true, item })
  } catch (error) { next(error) }
})
workloadRoutes.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await memoryRepository.deleteWorkload(req.workspaceId, req.params.id)
    if (!deleted) return res.status(404).json({ success: false, code: 'WORKLOAD_NOT_FOUND', message: 'Workload not found.' })
    res.status(204).send()
  } catch (error) { next(error) }
})
workloadRoutes.post('/:id/duplicate', async (req, res, next) => {
  try {
    const original = await memoryRepository.getWorkload(req.workspaceId, req.params.id)
    if (!original) return res.status(404).json({ success: false, code: 'WORKLOAD_NOT_FOUND', message: 'Workload not found.' })
    const { id, workspaceId, createdAt, updatedAt, monthlyCost, ...payload } = original
    const item = await memoryRepository.createWorkload(req.workspaceId, { ...payload, name: `${payload.name} copy` })
    res.status(201).json({ success: true, item })
  } catch (error) { next(error) }
})
