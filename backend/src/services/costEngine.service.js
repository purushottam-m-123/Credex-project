import Decimal from 'decimal.js'
import { AppError } from '../utils/errors.js'

const decimal = (value) => {
  if (value === null || value === undefined || value === '') throw new AppError('Pricing is unavailable.', 422, 'PRICING_UNAVAILABLE')
  const number = Number(value)
  if (!Number.isFinite(number) || number < 0) throw new AppError('Invalid numeric value.', 400, 'INVALID_NUMBER')
  return new Decimal(number)
}

export const calculateWorkloadCost = (workload, pricing) => {
  const requests = decimal(workload.requests)
  const inputTokens = decimal(workload.inputTokens)
  const outputTokens = decimal(workload.outputTokens)
  if (requests.lt(1) || inputTokens.lt(0) || outputTokens.lt(0)) throw new AppError('Invalid workload usage values.', 400, 'INVALID_WORKLOAD')

  const inputPrice = decimal(pricing.inputPricePerMillion)
  const outputPrice = decimal(pricing.outputPricePerMillion)
  const inputCount = requests.times(inputTokens)
  const outputCount = requests.times(outputTokens)
  const inputCost = inputCount.div(1000000).times(inputPrice)
  const outputCost = outputCount.div(1000000).times(outputPrice)
  let cachingCost = new Decimal(0)
  let batchCost = new Decimal(0)

  if (workload.cacheableInput && pricing.cachedInputPricePerMillion !== null && pricing.cachedInputPricePerMillion !== undefined) {
    const eligibleInput = inputCount.times(decimal(workload.cacheableInput).div(100))
    const normalCost = eligibleInput.div(1000000).times(inputPrice)
    const cachedCost = eligibleInput.div(1000000).times(decimal(pricing.cachedInputPricePerMillion))
    cachingCost = normalCost.minus(cachedCost)
  }
  if (workload.batchPercentage && pricing.batchDiscount !== null && pricing.batchDiscount !== undefined) {
    const eligibleRequests = requests.times(decimal(workload.batchPercentage).div(100))
    const eligibleInput = eligibleRequests.times(inputTokens)
    const eligibleOutput = eligibleRequests.times(outputTokens)
    const eligibleCost = eligibleInput.div(1000000).times(inputPrice).plus(eligibleOutput.div(1000000).times(outputPrice))
    batchCost = eligibleCost.times(decimal(pricing.batchDiscount).div(100))
  }

  const baseCost = inputCost.plus(outputCost)
  const optimizedCost = Decimal.max(0, baseCost.minus(cachingCost).minus(batchCost))
  return {
    inputTokens: inputCount.toDecimalPlaces(0).toNumber(),
    outputTokens: outputCount.toDecimalPlaces(0).toNumber(),
    inputCost: inputCost.toDecimalPlaces(6).toNumber(),
    outputCost: outputCost.toDecimalPlaces(6).toNumber(),
    currentMonthlyCost: baseCost.toDecimalPlaces(6).toNumber(),
    optimizedMonthlyCost: optimizedCost.toDecimalPlaces(6).toNumber(),
    monthlySavings: baseCost.minus(optimizedCost).toDecimalPlaces(6).toNumber(),
    annualCost: baseCost.times(12).toDecimalPlaces(6).toNumber(),
    perRequestCost: baseCost.div(requests).toDecimalPlaces(8).toNumber(),
  }
}

export const aggregateAnalysis = (workloads, priceLookup) => {
  const breakdown = workloads.map((workload) => {
    const pricing = priceLookup(workload.provider, workload.model)
    if (!pricing) throw new AppError(`Pricing metadata is unavailable for ${workload.model}.`, 422, 'PRICING_UNAVAILABLE')
    return { workload, pricing, costs: calculateWorkloadCost({
      requests: workload.requests,
      inputTokens: workload.inputTokens,
      outputTokens: workload.outputTokens,
      cacheableInput: workload.cacheableInput || workload.cacheableInputPercentage || 0,
      batchPercentage: workload.batchPercentage || 0,
    }, pricing) }
  })
  const current = breakdown.reduce((sum, item) => sum.plus(item.costs.currentMonthlyCost), new Decimal(0))
  const optimized = breakdown.reduce((sum, item) => sum.plus(item.costs.optimizedMonthlyCost), new Decimal(0))
  const savings = current.minus(optimized)
  const leverBreakdown = breakdown.map(({ workload, costs }) => ({
    workload: workload.name,
    modelDowngrade: 0,
    routing: 0,
    promptCaching: Number(workload.cacheableInput || 0) > 0 ? costs.monthlySavings : 0,
    batchProcessing: 0,
    committedCapacity: 0,
    applicationOrder: ['baseline','model_downgrade','routing','caching','batch','committed_capacity'],
  }))
  return {
    currentMonthly: current.toDecimalPlaces(6).toNumber(),
    optimizedMonthly: optimized.toDecimalPlaces(6).toNumber(),
    monthlySavings: savings.toDecimalPlaces(6).toNumber(),
    annualSavings: savings.times(12).toDecimalPlaces(6).toNumber(),
    savingsPercentage: current.gt(0) ? savings.div(current).times(100).toDecimalPlaces(2).toNumber() : 0,
    breakdown,
    leverBreakdown,
  }
}
