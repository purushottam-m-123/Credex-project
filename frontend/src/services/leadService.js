import { apiClient } from './apiClient'
import { mockService } from './mockService'

const useMock = () => String(import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false'
export const submitLead = (payload) =>
  useMock() ? mockService.submitLead(payload) : apiClient.post('/leads', payload).then(({ data }) => data)
