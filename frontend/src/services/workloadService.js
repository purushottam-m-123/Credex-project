import { apiClient } from './apiClient'
import { demoWorkloads } from '../data/advancedMockData'

const useMock = () => String(import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false'
export const listWorkloads = () => useMock() ? Promise.resolve(demoWorkloads) : apiClient.get('/workloads').then(({data})=>data)
export const createWorkload = (payload) => useMock() ? Promise.resolve({...payload,id:crypto.randomUUID()}) : apiClient.post('/workloads',payload).then(({data})=>data)
export const updateWorkload = (id,payload) => useMock() ? Promise.resolve({...payload,id}) : apiClient.put(`/workloads/${id}`,payload).then(({data})=>data)
export const deleteWorkload = (id) => useMock() ? Promise.resolve({id}) : apiClient.delete(`/workloads/${id}`).then(({data})=>data)
