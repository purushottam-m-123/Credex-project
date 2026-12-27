import { apiClient } from './apiClient'
import { calculateScenario } from '../utils/calculations'

const useMock = () => String(import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false'
export const calculateScenarioApi = (payload) => useMock() ? Promise.resolve(calculateScenario(payload)) : apiClient.post('/scenarios/calculate',payload).then(({data})=>data)
