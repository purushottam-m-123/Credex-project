export const validateWorkload = (workload) => {
  const errors = {}
  if (!workload.name?.trim()) errors.name = 'Enter a workload name.'
  if (!workload.provider) errors.provider = 'Select a provider.'
  if (!workload.model) errors.model = 'Select a model.'
  if (!workload.taskType) errors.taskType = 'Select a task type.'
  if (!workload.quality) errors.quality = 'Select a quality requirement.'

  const numericRules = [
    ['requests', 'Monthly requests', 1, 100000000],
    ['inputTokens', 'Input tokens', 1, 1000000],
    ['outputTokens', 'Output tokens', 0, 1000000],
  ]
  numericRules.forEach(([key, label, min, max]) => {
    const value = Number(workload[key])
    if (!Number.isFinite(value) || value < min || value > max) {
      errors[key] = `${label} must be between ${formatNumber(min)} and ${formatNumber(max)}.`
    }
  })

  ;['repeatedPrompt', 'cacheableInput', 'batchPercentage'].forEach((key) => {
    const value = Number(workload[key] || 0)
    if (!Number.isFinite(value) || value < 0 || value > 100) {
      errors[key] = 'Enter a percentage from 0 to 100.'
    }
  })
  return errors
}

const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value)
