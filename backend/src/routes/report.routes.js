import { Router } from 'express'
import { z } from 'zod'
import crypto from 'node:crypto'
import { validate } from '../middleware/validate.js'
import { reportCreateSchema } from '../validators/report.validator.js'
import { memoryRepository } from '../services/repository.service.js'

export const reportRoutes = Router()

const publicAllowlist = (row) => ({
  slug: row.slug,
  reportDate: row.analysis?.reportDate || row.createdAt,
  summary: row.analysis?.summary,
  chart: row.analysis?.chart,
  models: row.analysis?.models,
  opportunities: row.analysis?.opportunities,
  workloads: row.analysis?.workloads,
  pricing: row.analysis?.pricing,
  dataQuality: row.analysis?.dataQuality,
  isMock: row.analysis?.isMock,
})

reportRoutes.get('/', async (req, res, next) => {
  try {
    const reports = await memoryRepository.listReports(req.workspaceId)
    res.json({ success: true, items: reports.map((row) => ({ slug: row.slug, createdAt: row.createdAt, public: row.public, expiresAt: row.expiresAt })) })
  } catch (error) { next(error) }
})

reportRoutes.post('/', validate(reportCreateSchema), async (req, res, next) => {
  try {
    const analysis = req.body.analysis
    if (!analysis) return res.status(400).json({ success: false, code: 'ANALYSIS_REQUIRED', message: 'A public report requires an analysis snapshot.' })
    const row = await memoryRepository.saveReport(req.workspaceId, {
      slug: crypto.randomBytes(18).toString('base64url'),
      public: req.body.public,
      expiresAt: req.body.expiresAt,
      analysis,
    })
    res.status(201).json({ success: true, slug: row.slug, reportUrl: `${process.env.PUBLIC_APP_URL || 'http://localhost:5173'}/report/${row.slug}` })
  } catch (error) { next(error) }
})

reportRoutes.get('/:slug', async (req, res, next) => {
  try {
    const row = await memoryRepository.getPublicReport(req.params.slug)
    if (!row) return res.status(404).json({ success: false, code: 'REPORT_NOT_FOUND', message: 'Report not found or expired.' })
    res.json({ success: true, report: publicAllowlist(row) })
  } catch (error) { next(error) }
})
