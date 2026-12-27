import { apiClient } from './apiClient'
import { projectForecast } from '../utils/calculations'

const useMock = () => String(import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false'
export const calculateForecast = (baseMonthly, assumptions) => useMock() ? Promise.resolve(projectForecast(baseMonthly,assumptions)) : apiClient.post('/forecast/calculate',{baseMonthly,assumptions}).then(({data})=>data)
