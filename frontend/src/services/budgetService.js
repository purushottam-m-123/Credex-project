import { apiClient } from './apiClient'
const useMock = () => String(import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false'
export const saveBudget = (payload) => useMock() ? Promise.resolve(payload) : apiClient.post('/budgets',payload).then(({data})=>data)
