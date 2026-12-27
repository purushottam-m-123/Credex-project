import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateWorkloadCost, aggregateAnalysis } from '../../src/services/costEngine.service.js'

const pricing = { inputPricePerMillion: 2, outputPricePerMillion: 8, cachedInputPricePerMillion: 0.5, batchDiscount: 50 }

test('calculates basic input cost', () => {
  const result = calculateWorkloadCost({ requests: 100000, inputTokens: 1000, outputTokens: 0 }, pricing)
  assert.equal(result.inputCost, 200)
})

test('calculates output cost', () => {
  const result = calculateWorkloadCost({ requests: 1000, inputTokens: 0, outputTokens: 500 }, pricing)
  assert.equal(result.outputCost, 4)
})

test('aggregates multiple workloads', () => {
  const result = aggregateAnalysis([
    { name: 'A', provider: 'OpenAI', model: 'GPT-4.1', requests: 1000, inputTokens: 100, outputTokens: 50 },
    { name: 'B', provider: 'OpenAI', model: 'GPT-4.1', requests: 2000, inputTokens: 100, outputTokens: 50 },
  ], () => pricing)
  assert.ok(result.currentMonthly > 0)
  assert.equal(result.breakdown.length, 2)
})

test('calculates caching savings only with supplied cache eligibility', () => {
  const result = calculateWorkloadCost({ requests: 1000, inputTokens: 1000, outputTokens: 100, cacheableInput: 50 }, pricing)
  assert.ok(result.monthlySavings > 0)
})

test('calculates batch discount only with eligibility', () => {
  const result = calculateWorkloadCost({ requests: 1000, inputTokens: 1000, outputTokens: 100, batchPercentage: 100 }, pricing)
  assert.ok(result.monthlySavings > 0)
})

test('rejects negative usage values', () => {
  assert.throws(() => calculateWorkloadCost({ requests: -1, inputTokens: 100, outputTokens: 100 }, pricing), /Invalid/)
})

test('rejects NaN and Infinity usage values', () => {
  assert.throws(() => calculateWorkloadCost({ requests: Infinity, inputTokens: 100, outputTokens: 100 }, pricing))
  assert.throws(() => calculateWorkloadCost({ requests: NaN, inputTokens: 100, outputTokens: 100 }, pricing))
})

test('returns no caching or batch savings when metadata is absent', () => {
  const result = calculateWorkloadCost(
    { requests: 1000, inputTokens: 1000, outputTokens: 100, cacheableInput: 50, batchPercentage: 50 },
    { inputPricePerMillion: 2, outputPricePerMillion: 8 },
  )
  assert.equal(result.monthlySavings, 0)
})

test('does not double-count when caching and batch are both eligible', () => {
  const result = calculateWorkloadCost({
    requests:10000,
    inputTokens:1000,
    outputTokens:500,
    cacheableInput:50,
    batchPercentage:50,
  }, pricing)
  assert.ok(result.monthlySavings > 0)
  assert.ok(result.optimizedMonthlyCost >= 0)
  assert.ok(result.monthlySavings <= result.currentMonthlyCost)
})
