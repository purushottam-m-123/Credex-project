export const demoWorkloads = [
  { id: '1', name: 'Customer Support Bot', project: 'Support Platform', team: 'CX Engineering', environment: 'Production', provider: 'OpenAI', model: 'GPT-4.1', task: 'Customer Support', requests: 100000, inputTokens: 1000, outputTokens: 500, cost: 4280, tags: ['chat', 'customer-facing'], description: 'Customer-facing support assistant with repeated product context.' },
  { id: '2', name: 'AI Content Generator', project: 'Growth Studio', team: 'Marketing', environment: 'Production', provider: 'Anthropic', model: 'Claude Sonnet', task: 'Content Generation', requests: 62000, inputTokens: 1800, outputTokens: 900, cost: 3190, tags: ['content', 'long-form'], description: 'Draft generation and editorial rewriting workflows.' },
  { id: '3', name: 'Document Summarizer', project: 'Legal Ops', team: 'Operations', environment: 'Staging', provider: 'Google Gemini', model: 'Gemini 2.5 Flash', task: 'Summarization', requests: 48000, inputTokens: 2400, outputTokens: 350, cost: 1840, tags: ['document', 'rag'], description: 'Document and meeting summarization pipeline.' },
  { id: '4', name: 'Code Assistant', project: 'Developer Tools', team: 'Platform', environment: 'Development', provider: 'OpenAI', model: 'GPT-4.1 mini', task: 'Code Generation', requests: 35000, inputTokens: 1600, outputTokens: 700, cost: 2210, tags: ['developer', 'code'], description: 'Internal coding and pull request review assistant.' },
  { id: '5', name: 'RAG Knowledge Assistant', project: 'Knowledge Hub', team: 'Search', environment: 'Production', provider: 'Google Gemini', model: 'Gemini 2.5 Pro', task: 'Extraction', requests: 28000, inputTokens: 3000, outputTokens: 450, cost: 2560, tags: ['rag', 'search'], description: 'Knowledge-base retrieval and grounded responses.' },
  { id: '6', name: 'Lead Classification System', project: 'Revenue Ops', team: 'Sales Systems', environment: 'Production', provider: 'Anthropic', model: 'Claude Haiku', task: 'Classification', requests: 92000, inputTokens: 420, outputTokens: 80, cost: 980, tags: ['classification', 'sales'], description: 'Small-format lead qualification and routing.' },
]

export const modelCatalog = [
  { id: 'gpt-41', name: 'GPT-4.1', provider: 'OpenAI', input: null, output: null, context: null, capabilities: ['Text', 'Code'], updated: 'Not supplied', source: 'Backend catalog required' },
  { id: 'gpt-mini', name: 'GPT-4.1 mini', provider: 'OpenAI', input: null, output: null, context: null, capabilities: ['Text', 'Fast'], updated: 'Not supplied', source: 'Backend catalog required' },
  { id: 'claude-sonnet', name: 'Claude Sonnet', provider: 'Anthropic', input: null, output: null, context: null, capabilities: ['Text', 'Analysis'], updated: 'Not supplied', source: 'Backend catalog required' },
  { id: 'claude-haiku', name: 'Claude Haiku', provider: 'Anthropic', input: null, output: null, context: null, capabilities: ['Text', 'Fast'], updated: 'Not supplied', source: 'Backend catalog required' },
  { id: 'gemini-pro', name: 'Gemini 2.5 Pro', provider: 'Google', input: null, output: null, context: null, capabilities: ['Text', 'Multimodal'], updated: 'Not supplied', source: 'Backend catalog required' },
]

export const demoTrends = [
  { date: 'Nov 28', current: 132, previous: 120 },
  { date: 'Dec 01', current: 148, previous: 128 },
  { date: 'Dec 04', current: 141, previous: 137 },
  { date: 'Dec 07', current: 166, previous: 145 },
  { date: 'Dec 10', current: 159, previous: 151 },
  { date: 'Dec 13', current: 178, previous: 160 },
  { date: 'Dec 16', current: 172, previous: 168 },
  { date: 'Dec 19', current: 196, previous: 174 },
  { date: 'Dec 22', current: 188, previous: 181 },
  { date: 'Dec 27', current: 218, previous: 190 },
]

export const demoReports = [
  { id: 'r-1042', name: 'December Production Review', date: '2026-12-27', workloads: 4, spending: 4280, savings: 1896, status: 'Saved' },
  { id: 'r-1038', name: 'Q4 Model Comparison', date: '2026-12-18', workloads: 6, spending: 5120, savings: 2240, status: 'Saved' },
  { id: 'r-1029', name: 'Caching Opportunity Analysis', date: '2026-12-08', workloads: 3, spending: 2960, savings: 760, status: 'Shared' },
]
