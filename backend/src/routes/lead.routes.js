import { Router } from 'express'
import { validate } from '../middleware/validate.js'
import { leadSchema } from '../validators/report.validator.js'
import { memoryRepository } from '../services/repository.service.js'
import { env } from '../config/env.js'
import { Resend } from 'resend'
import { rateLimit } from 'express-rate-limit'

export const leadRoutes = Router()
const leadLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-7', legacyHeaders: false })
leadRoutes.use(leadLimiter)
leadRoutes.post('/', validate(leadSchema), async (req, res, next) => {
  try {
    const idempotencyKey = req.headers['idempotency-key'] || null
    const lead = await memoryRepository.saveLead(req.workspaceId, { ...req.body, idempotencyKey })
    let emailStatus = 'UNCONFIGURED'
    if (env.resendApiKey) {
      try {
        const resend = new Resend(env.resendApiKey)
        await resend.emails.send({
          from: env.reportFromEmail,
          to: [req.body.email],
          subject: 'Your Meterline AI Cost Optimization Report',
          html: `<h1>Your Meterline report is ready</h1><p>Open report: ${req.body.reportReference || env.publicAppUrl}</p>`,
        })
        emailStatus = 'SENT'
      } catch {
        emailStatus = 'FAILED'
      }
    }
    res.status(202).json({ success: true, leadSaved: true, emailStatus, leadId: lead.id })
  } catch (error) { next(error) }
})
