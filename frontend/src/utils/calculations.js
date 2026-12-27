export const calculateScenario = ({
  baseCost = 0,
  requests = 100,
  baseRequests = 100,
  inputTokens = 1000,
  baseInputTokens = 1000,
  outputTokens = 500,
  baseOutputTokens = 500,
  cacheEligible = 0,
  tokenReduction = 0,
  batchEligible = 0,
  modelCostFactor = 1,
}) => {
  const requestFactor = baseRequests ? requests / baseRequests : 1
  const inputFactor = baseInputTokens ? inputTokens / baseInputTokens : 1
  const outputFactor = baseOutputTokens ? outputTokens / baseOutputTokens : 1
  const reductionFactor = 1 - Math.max(0, Math.min(100, tokenReduction)) / 100
  const cacheFactor = 1 - (Math.max(0, Math.min(100, cacheEligible)) / 100) * 0.2
  const batchFactor = 1 - (Math.max(0, Math.min(100, batchEligible)) / 100) * 0.15
  const monthlyCost = baseCost * requestFactor * ((inputFactor + outputFactor) / 2) * reductionFactor * cacheFactor * batchFactor * modelCostFactor
  const annualCost = monthlyCost * 12
  const costPerRequest = requests ? monthlyCost / requests : 0
  return { monthlyCost, annualCost, costPerRequest, totalTokens: requests * (inputTokens + outputTokens) }
}

export const projectForecast = (baseMonthly, assumptions = {}) => {
  const requestGrowth = Number(assumptions.requestGrowth || 0) / 100
  const inputGrowth = Number(assumptions.inputGrowth || 0) / 100
  const outputGrowth = Number(assumptions.outputGrowth || 0) / 100
  const pricingChange = Number(assumptions.pricingChange || 0) / 100
  const cacheAdoption = Number(assumptions.cacheAdoption || 0) / 100
  return [1, 3, 6, 12].map((month) => {
    const multiplier = (1 + requestGrowth) ** month * (1 + (inputGrowth + outputGrowth) / 2) ** month * (1 + pricingChange) * (1 - cacheAdoption * 0.2)
    return { month, baseline: baseMonthly * (1 + requestGrowth) ** month, projected: baseMonthly * multiplier }
  })
}
