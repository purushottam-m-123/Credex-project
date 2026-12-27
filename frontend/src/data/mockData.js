export const mockCatalog = {
  providers: [
    {
      id: 'openai',
      name: 'OpenAI',
      models: [
        { id: 'gpt-4.1', name: 'GPT-4.1' },
        { id: 'gpt-4.1-mini', name: 'GPT-4.1 mini' },
        { id: 'gpt-4o-mini', name: 'GPT-4o mini' },
      ],
    },
    {
      id: 'anthropic',
      name: 'Anthropic',
      models: [
        { id: 'claude-sonnet', name: 'Claude Sonnet' },
        { id: 'claude-haiku', name: 'Claude Haiku' },
      ],
    },
    {
      id: 'google',
      name: 'Google Gemini',
      models: [
        { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro' },
        { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
      ],
    },
    { id:'mistral',name:'Mistral',models:[{id:'mistral-large',name:'Mistral Large'},{id:'mistral-medium',name:'Mistral Medium'},{id:'mistral-small',name:'Mistral Small'}]},
    { id:'deepseek',name:'DeepSeek',models:[{id:'deepseek-chat',name:'DeepSeek Chat'},{id:'deepseek-coder',name:'DeepSeek Coder'},{id:'deepseek-reasoner',name:'DeepSeek Reasoner'}]},
    { id:'groq',name:'Groq',models:[{id:'llama-3.3-70b-versatile',name:'Llama 3.3 70B'},{id:'llama-3.1-8b-instant',name:'Llama 3.1 8B'}]},
    { id:'together',name:'Together',models:[{id:'qwen2.5-72b',name:'Qwen 2.5 72B'}]},
  ],
  label: 'Development mock catalog',
  pricingStatus: 'metadata-only',
}

export const mockAnalysis = {
  isMock: true,
  reportDate: 'December 27, 2026',
  summary: {
    currentMonthly: 4280,
    optimizedMonthly: 2384,
    monthlySavings: 1896,
    annualSavings: 22752,
    savingsPercent: 44,
  },
  chart: [
    { name: 'Current', current: 4280, optimized: 2384 },
  ],
  models: [
    { model: 'GPT-4.1', provider: 'OpenAI', cost: 4280, difference: 0, quality: 'High', recommendation: 'Current Model', status: 'current' },
    { model: 'GPT-4.1 mini', provider: 'OpenAI', cost: 2860, difference: -1420, quality: 'High fit', recommendation: 'Recommended', status: 'recommended' },
    { model: 'GPT-4o mini', provider: 'OpenAI', cost: 2384, difference: -1896, quality: 'Balanced fit', recommendation: 'Lower cost', status: 'lower' },
  ],
  opportunities: [
    {
      type: 'model',
      title: 'Model Switching',
      explanation: 'A lower-cost model appears suitable for your selected balanced-quality workload.',
      impact: 'Illustrative potential: $1,896/month',
      confidence: 'Needs validation',
      assumptions: 'Assumes task performance and latency remain acceptable after testing.',
    },
    {
      type: 'cache',
      title: 'Prompt Caching',
      explanation: 'Repeated context may qualify for provider-supported caching.',
      impact: 'Illustrative potential: $420/month',
      confidence: 'Eligible to evaluate',
      assumptions: 'Actual benefit depends on provider support and cache hit rate.',
    },
    {
      type: 'batch',
      title: 'Batch Processing',
      explanation: 'Some asynchronous workloads may be suitable for a batch API.',
      impact: 'Illustrative potential: $310/month',
      confidence: 'Conditional',
      assumptions: 'Savings depend on workload latency tolerance and provider support.',
    },
    {
      type: 'token',
      title: 'Token Optimization',
      explanation: 'Shortening prompts and limiting output length could reduce token volume.',
      impact: 'Illustrative potential: $280/month',
      confidence: 'Needs workload review',
      assumptions: 'Based on prompt and response lengths supplied in the calculator.',
    },
  ],
  workloads: [
    {
      name: 'Customer Support Assistant',
      provider: 'OpenAI',
      model: 'GPT-4.1',
      requests: 100000,
      inputTokens: 1000,
      outputTokens: 500,
      currentCost: 4280,
      optimizedCost: 2384,
      opportunities: ['Prompt caching', 'Model switching', 'Token reduction'],
    },
  ],
  pricing: {
    source: 'Illustrative mock metadata',
    updatedAt: 'Not supplied',
    inputPerMillion: null,
    outputPerMillion: null,
    cache: 'Caching assumptions are not verified.',
    batch: 'Batch assumptions are not verified.',
  },
}

export const mockReport = mockAnalysis
