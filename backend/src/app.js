import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { rateLimit } from 'express-rate-limit'
import swaggerUi from 'swagger-ui-express'
import { env } from './config/env.js'
import { supabaseConfigured } from './config/supabase.js'
import { requestIdMiddleware } from './middleware/requestId.js'
import { workspaceMiddleware } from './middleware/workspace.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import { pricingRoutes } from './routes/pricing.routes.js'
import { workloadRoutes } from './routes/workload.routes.js'
import { analysisRoutes } from './routes/analysis.routes.js'
import { reportRoutes } from './routes/report.routes.js'
import { leadRoutes } from './routes/lead.routes.js'
import { intakeRoutes } from './routes/intake.routes.js'

export const app = express()

app.set('trust proxy', 1)
app.disable('x-powered-by')
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: false, limit: '1mb' }))
app.use(cookieParser())
app.use(requestIdMiddleware)

const corsMiddleware = cors({
  origin(origin, callback) {
    if (!origin || env.corsOrigins.includes(origin)) return callback(null, true)
    callback(new Error('Origin is not allowed'))
  },
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Idempotency-Key', 'X-Request-ID'],
})
app.use(corsMiddleware)

app.use(rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
}))
app.get('/api/health', (req, res) => res.json({
  success: true,
  status: 'ok',
  supabase: supabaseConfigured ? 'configured' : 'memory-fallback',
  dataMode: 'DEMO',
}))

const openApi = {
  openapi: '3.0.3',
  info: { title: 'Meterline API', version: '1.0.0' },
  servers: [{ url: '/api' }],
  paths: {
    '/pricing/models': { get: { responses: { 200: { description: 'Demo or live model catalog' } } } },
    '/analyze': { post: { responses: { 201: { description: 'Cost analysis snapshot' } } } },
    '/workloads': { get: { responses: { 200: { description: 'Workspace workloads' } } }, post: { responses: { 201: { description: 'Created workload' } } } },
  },
}
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApi))

app.use('/api', workspaceMiddleware)
app.use('/api/pricing', pricingRoutes)
app.use('/api/workloads', workloadRoutes)
app.use('/api/analyze', analysisRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/leads', leadRoutes)
app.use('/api/intake', intakeRoutes)

app.get('/share/:slug', async (req, res) => {
  const { memoryRepository } = await import('./services/repository.service.js')
  const row = await memoryRepository.getPublicReport(req.params.slug)
  if (!row) return res.status(404).send('<html><body><h1>Report not found or expired</h1></body></html>')
  const publicUrl = `${env.publicAppUrl}/report/${row.slug}`
  const imageUrl = `${req.protocol}://${req.get('host')}/api/reports/${row.slug}/og.png`
  res.type('html').send(`<!doctype html><html><head><title>AI Cost Optimization Report</title><meta property="og:title" content="AI Cost Optimization Report"/><meta property="og:description" content="Meterline AI cost intelligence report"/><meta property="og:image" content="${imageUrl}"/><meta property="og:url" content="${publicUrl}"/><meta name="twitter:card" content="summary_large_image"/><meta http-equiv="refresh" content="0;url=${publicUrl}"/></head><body></body></html>`)
})

app.get('/api/reports/:slug/og.png', async (req, res) => {
  const { memoryRepository } = await import('./services/repository.service.js')
  const report = await memoryRepository.getPublicReport(req.params.slug)
  if (!report) return res.status(404).json({ success: false, code: 'REPORT_NOT_FOUND', message: 'Report not found or expired.' })
  const summary = report.analysis?.summary || {}
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#635BFF"/><rect x="44" y="44" width="1112" height="542" rx="24" fill="#FFFFFF"/><text x="90" y="145" font-family="Arial" font-size="38" font-weight="700" fill="#0F172A">Meterline AI Cost Report</text><text x="90" y="220" font-family="Arial" font-size="24" fill="#64748B">Monthly spend</text><text x="90" y="285" font-family="Arial" font-size="64" font-weight="700" fill="#0F172A">$${Number(summary.currentMonthly || 0).toLocaleString('en-US')}</text><text x="620" y="220" font-family="Arial" font-size="24" fill="#64748B">Potential monthly savings</text><text x="620" y="285" font-family="Arial" font-size="64" font-weight="700" fill="#16A34A">$${Number(summary.monthlySavings || 0).toLocaleString('en-US')}</text><text x="90" y="500" font-family="Arial" font-size="22" fill="#64748B">${summary.savingsPercent ? Number(summary.savingsPercent).toFixed(1) + '% illustrative savings' : 'Illustrative analysis'}</text></svg>`
  res.setHeader('Cache-Control', 'public, max-age=300')
  res.setHeader('Content-Type', 'image/svg+xml')
  res.send(svg)
})

app.use(notFoundHandler)
app.use(errorHandler)

