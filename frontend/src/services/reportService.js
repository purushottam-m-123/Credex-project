import { apiClient } from './apiClient'
import { mockService } from './mockService'

const useMock = () => String(import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false'

export const createReport = (analysis, lead) =>
  useMock() ? mockService.createReport({ analysis, lead }) : apiClient.post('/reports', { analysis, lead }).then(({ data }) => data)
export const getPublicReport = (slug) =>
  useMock()
    ? mockService.getReport(slug)
    : apiClient.get(`/reports/${encodeURIComponent(slug)}`).then(({ data }) => data.report)
