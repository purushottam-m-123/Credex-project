import test from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import { app } from '../../src/app.js'

const validWorkload = {
  name: 'Support bot',
  provider: 'OpenAI',
  model: 'GPT-4.1',
  requests: 100000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: 'Customer Support',
  quality: 'Balanced',
  repeatedPrompt: 20,
  cacheableInput: 25,
  batchPercentage: 0,
}

test('pricing providers and models endpoints work', async () => {
  const providers = await request(app).get('/api/pricing/providers')
  assert.equal(providers.status, 200)
  assert.ok(providers.body.providers.length >= 3)
  const models = await request(app).get('/api/pricing/models')
  assert.equal(models.status, 200)
  assert.equal(models.body.dataStatus, 'DEMO')
})

test('creates, lists, updates and deletes a workspace workload', async () => {
  const agent = request(app)
  const created = await agent.post('/api/workloads').send(validWorkload)
  assert.equal(created.status, 201)
  assert.equal(created.body.item.name, 'Support bot')
  const cookie = created.headers['set-cookie']
  assert.ok(cookie)
  const list = await agent.get('/api/workloads').set('Cookie', cookie)
  assert.equal(list.status, 200)
  assert.equal(list.body.items.length, 1)
  const updated = await agent.patch(`/api/workloads/${created.body.item.id}`).set('Cookie', cookie).send({ name: 'Updated bot' })
  assert.equal(updated.status, 200)
  assert.equal(updated.body.item.name, 'Updated bot')
  const removed = await agent.delete(`/api/workloads/${created.body.item.id}`).set('Cookie', cookie)
  assert.equal(removed.status, 204)
})

test('rejects invalid workload numbers', async () => {
  const response = await request(app).post('/api/workloads').send({ ...validWorkload, requests: -10 })
  assert.equal(response.status, 400)
  assert.equal(response.body.code, 'VALIDATION_ERROR')
})

test('analysis endpoint safely rejects missing verified pricing', async () => {
  const response = await request(app).post('/api/analyze').send({ workloads: [validWorkload] })
  assert.equal(response.status, 422)
  assert.equal(response.body.code, 'PRICING_UNAVAILABLE')
})

test('public report hides private lead fields', async () => {
  const agent = request(app)
  const snapshot = { reportDate:'2026-12-27', summary:{currentMonthly:600,optimizedMonthly:400,monthlySavings:200,annualSavings:2400,savingsPercent:33}, isMock:true }
  const created = await agent.post('/api/reports').send({ analysis:snapshot, public:true })
  assert.equal(created.status, 201)
  const publicReport = await agent.get(`/api/reports/${created.body.slug}`)
  assert.equal(publicReport.status, 200)
  assert.equal(JSON.stringify(publicReport.body).includes('email'), false)
  assert.equal(JSON.stringify(publicReport.body).includes('workspaceId'), false)
})

test('unknown report returns 404', async () => {
  const response = await request(app).get('/api/reports/not-a-real-report')
  assert.equal(response.status, 404)
})

test('lead capture saves lead even without Resend credentials', async () => {
  const response = await request(app).post('/api/leads').send({
    email: 'owner@example.com',
    name: 'Owner',
    consent: true,
  })
  assert.equal(response.status, 202)
  assert.equal(response.body.leadSaved, true)
  assert.equal(response.body.emailStatus, 'UNCONFIGURED')
})

test('lead capture rejects invalid email and missing consent', async () => {
  const emailResponse = await request(app).post('/api/leads').send({ email: 'invalid', consent: true })
  assert.equal(emailResponse.status, 400)
  const consentResponse = await request(app).post('/api/leads').send({ email: 'owner@example.com', consent: false })
  assert.equal(consentResponse.status, 400)
})
