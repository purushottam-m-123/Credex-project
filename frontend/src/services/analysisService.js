import { apiClient } from './apiClient'
import { mockService } from './mockService'

const useMock = () => String(import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false'

export const getModels = () => useMock()
  ? mockService.getModels()
  : apiClient.get('/pricing/models').then(({ data }) => {
      const providers = (data.providers || []).map((name) => ({
        id: name.toLowerCase().replace(/\s+/g, '-'),
        name,
        models: (data.items || []).filter((item) => item.provider === name).map((item) => ({ id: item.modelId, name: item.displayName })),
      }))
      return { providers, catalogLabel: data.dataStatus === 'DEMO' ? 'DEMO model catalog' : 'Live model catalog' }
    })
export const analyzeWorkloads = (workloads) =>
  useMock() ? mockService.analyze({ workloads }) : apiClient.post('/analyze', { workloads }).then(({ data }) => data)
export const parseDescription = (description) =>
  useMock() ? mockService.parseDescription(description) : apiClient.post('/intake/parse', { description }).then(({ data }) => data)
