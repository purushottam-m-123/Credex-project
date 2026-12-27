import { mockAnalysis, mockCatalog, mockReport } from '../data/mockData'

const wait = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockService = {
  getModels: async () => {
    await wait()
    return mockCatalog
  },
  analyze: async (payload) => {
    await wait(900)
    return mockAnalysis
  },
  createReport: async () => {
    await wait(800)
    return { slug: 'meterline-demo-report', reportUrl: `${window.location.origin}/report/meterline-demo-report` }
  },
  getReport: async (slug) => {
    await wait(650)
    if (slug === 'not-found') throw new Error('This report could not be found.')
    return { ...mockReport, slug }
  },
  submitLead: async () => {
    await wait(700)
    return { success: true }
  },
  parseDescription: async (description) => {
    await wait(800)
    return {
      mock: true,
      workloads: [
        {
          id: crypto.randomUUID(),
          name: 'Customer Support Assistant',
          provider: 'OpenAI',
          model: 'GPT-4.1',
          requests: 100000,
          inputTokens: 1000,
          outputTokens: 500,
          taskType: 'Customer Support',
          quality: 'Balanced',
          repeatedPrompt: 35,
          cacheableInput: 25,
          batchPercentage: 0,
          sourceDescription: description,
        },
      ],
    }
  },
}
