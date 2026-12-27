import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Copy, Plus, Trash2, ChevronDown, Info } from 'lucide-react'
import toast from 'react-hot-toast'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Container from '../components/layout/Container'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import Badge from '../components/common/Badge'
import { analyzeWorkloads, getModels, parseDescription } from '../services/analysisService'
import { validateWorkload } from '../utils/validators'
import { formatNumber } from '../utils/formatNumber'

const emptyWorkload = () => ({
  id: crypto.randomUUID(),
  name: '',
  provider: 'OpenAI',
  model: '',
  requests: '',
  inputTokens: '',
  outputTokens: '',
  taskType: '',
  quality: 'Balanced',
  repeatedPrompt: 0,
  cacheableInput: 0,
  batchPercentage: 0,
})

const WorkloadForm = ({ workload, index, catalog, onChange, onRemove, onDuplicate, errors }) => {
  const [advanced, setAdvanced] = useState(false)
  const provider = catalog.providers.find((item) => item.name === workload.provider)
  const update = (key, value) => onChange(workload.id, key, value)
  const fieldError = (key) => errors[key] && <span className="field-error">{errors[key]}</span>
  return (
    <Card className="workload-card">
      <div className="workload-head">
        <div><span className="workload-index">{String(index + 1).padStart(2, '0')}</span><h3>{workload.name || `Workload ${index + 1}`}</h3></div>
        <div className="workload-actions">
          <button type="button" className="icon-button" onClick={() => onDuplicate(workload)} title="Duplicate workload" aria-label="Duplicate workload"><Copy size={17} /></button>
          <button type="button" className="icon-button danger" onClick={() => onRemove(workload)} title="Remove workload" aria-label="Remove workload"><Trash2 size={17} /></button>
        </div>
      </div>
      <div className="form-grid">
        <label>Workload Name<input value={workload.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Customer support assistant" />{fieldError('name')}</label>
        <label>AI Provider<select value={workload.provider} onChange={(e) => { update('provider', e.target.value); update('model', '') }}><option value="">Select provider</option>{catalog.providers.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}</select>{fieldError('provider')}</label>
        <label>Model<select value={workload.model} onChange={(e) => update('model', e.target.value)}><option value="">Select model</option>{(provider?.models || []).map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}</select>{fieldError('model')}</label>
        <label>Monthly Requests<input type="number" min="1" max="100000000" value={workload.requests} onChange={(e) => update('requests', e.target.value)} placeholder="100000" />{fieldError('requests')}</label>
        <label>Average Input Tokens / Request<input type="number" min="1" max="1000000" value={workload.inputTokens} onChange={(e) => update('inputTokens', e.target.value)} placeholder="1000" />{fieldError('inputTokens')}</label>
        <label>Average Output Tokens / Request<input type="number" min="0" max="1000000" value={workload.outputTokens} onChange={(e) => update('outputTokens', e.target.value)} placeholder="500" />{fieldError('outputTokens')}</label>
        <label>Task Type<select value={workload.taskType} onChange={(e) => update('taskType', e.target.value)}><option value="">Select task</option>{['Customer Support','Summarization','Classification','Content Generation','Code Generation','Extraction','Other'].map((item) => <option key={item}>{item}</option>)}</select>{fieldError('taskType')}</label>
        <label>Quality Requirement<select value={workload.quality} onChange={(e) => update('quality', e.target.value)}>{['Budget Friendly','Balanced','High Quality','Frontier Models Only'].map((item) => <option key={item}>{item}</option>)}</select>{fieldError('quality')}</label>
      </div>
      <button className="advanced-toggle" type="button" onClick={() => setAdvanced((value) => !value)} aria-expanded={advanced}>
        <span>Advanced optimization inputs</span><ChevronDown size={18} className={advanced ? 'rotate' : ''} />
      </button>
      {advanced && (
        <div className="advanced-grid">
          <label>Repeated prompt percentage<input type="number" min="0" max="100" value={workload.repeatedPrompt} onChange={(e) => update('repeatedPrompt', e.target.value)} /><small>Share of requests that reuse substantial prompt context.</small>{fieldError('repeatedPrompt')}</label>
          <label>Estimated cacheable input %<input type="number" min="0" max="100" value={workload.cacheableInput} onChange={(e) => update('cacheableInput', e.target.value)} /><small>Only enter a value when provider caching is applicable.</small>{fieldError('cacheableInput')}</label>
          <label>Requests eligible for 24-hour batch %<input type="number" min="0" max="100" value={workload.batchPercentage} onChange={(e) => update('batchPercentage', e.target.value)} /><small>Portion of requests that can tolerate batch processing up to 24 hours.</small>{fieldError('batchPercentage')}</label>
        </div>
      )}
    </Card>
  )
}

const Calculator = () => {
  const navigate = useNavigate()
  const [mode, setMode] = useState('structured')
  const [catalog, setCatalog] = useState({ providers: [] })
  const [workloads, setWorkloads] = useState([emptyWorkload()])
  const [errors, setErrors] = useState({})
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [parsing, setParsing] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('meterline-calculator-state')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed.workloads) && parsed.workloads.length) setWorkloads(parsed.workloads)
        if (parsed.mode) setMode(parsed.mode)
        if (typeof parsed.description === 'string') setDescription(parsed.description)
      } catch {
        localStorage.removeItem('meterline-calculator-state')
      }
    }
  }, [])
  useEffect(() => {
    localStorage.setItem('meterline-calculator-state', JSON.stringify({ workloads, mode, description }))
  }, [workloads, mode, description])
  useEffect(() => { getModels().then(setCatalog).catch(() => setCatalog({ providers: [], error: true })) }, [])

  const updateWorkload = (id, key, value) => {
    setWorkloads((items) => items.map((item) => item.id === id ? { ...item, [key]: value } : item))
  }
  const removeWorkload = (workload) => {
    if (workloads.length === 1) {
      toast.error('Keep at least one workload.')
      return
    }
    setWorkloads((items) => items.filter((item) => item.id !== workload.id))
    toast.success(`${workload.name || 'Workload'} removed`)
  }
  const duplicateWorkload = (workload) => {
    setWorkloads((items) => [...items, { ...workload, id: crypto.randomUUID(), name: `${workload.name || 'Workload'} copy` }])
  }
  const clearAll = () => {
    setWorkloads([emptyWorkload()])
    setErrors({})
    setDescription('')
    toast.success('Calculator cleared')
  }
  const analyzeDescription = async () => {
    if (!description.trim()) {
      toast.error('Describe your AI workload first.')
      return
    }
    setParsing(true)
    try {
      const result = await parseDescription(description)
      setWorkloads(result.workloads)
      setMode('structured')
      toast.success(result.mock ? 'Mock parser added a sample workload' : 'Description analyzed')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setParsing(false)
    }
  }
  const calculate = async () => {
    const nextErrors = {}
    workloads.forEach((workload) => {
      const workloadErrors = validateWorkload(workload)
      if (Object.keys(workloadErrors).length) nextErrors[workload.id] = workloadErrors
    })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      toast.error('Review the highlighted workload fields.')
      return
    }
    setLoading(true)
    try {
      const analysis = await analyzeWorkloads(workloads)
      navigate('/results', { state: { analysis } })
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="calculator-page">
        <Container>
          <Link className="back-link" to="/"><ArrowLeft size={16} /> Back to Home</Link>
          <header className="page-header">
            <Badge tone="purple">Cost calculator</Badge>
            <h1>Let's Understand Your AI Workload</h1>
            <p>Tell us how your application uses AI so we can estimate your spending and identify optimization opportunities.</p>
          </header>
          {catalog.error && <div className="catalog-warning"><Info size={17} /> Live model metadata is unavailable. No verified model catalog or pricing is being claimed.</div>}
          <div className="mode-tabs" role="tablist" aria-label="Input method">
            <button type="button" role="tab" aria-selected={mode === 'structured'} className={mode === 'structured' ? 'active' : ''} onClick={() => setMode('structured')}>Structured Input</button>
            <button type="button" role="tab" aria-selected={mode === 'description'} className={mode === 'description' ? 'active' : ''} onClick={() => setMode('description')}>Describe Your Workload</button>
          </div>
          {mode === 'description' ? (
            <Card className="description-card">
              <label htmlFor="workload-description">Describe your AI workload</label>
              <textarea id="workload-description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Example: We run a customer-support chatbot using GPT models. We handle around 100,000 requests per month, with approximately 1,000 input tokens and 500 output tokens per request." />
              <div className="description-footer"><span><Info size={15} /> In mock mode, this creates a clearly labeled sample workload.</span><Button onClick={analyzeDescription} loading={parsing}>Analyze Description</Button></div>
            </Card>
          ) : (
            <div className="workload-list">
              {workloads.map((workload, index) => (
                <WorkloadForm key={workload.id} workload={workload} index={index} catalog={catalog} onChange={updateWorkload} onRemove={removeWorkload} onDuplicate={duplicateWorkload} errors={errors[workload.id] || {}} />
              ))}
              <div className="summary-strip">
                <span>{workloads.length} workload{workloads.length !== 1 ? 's' : ''}</span>
                <span>{formatNumber(workloads.reduce((sum, item) => sum + (Number(item.requests) || 0), 0))} monthly requests</span>
              </div>
              <button className="add-workload" type="button" onClick={() => setWorkloads((items) => [...items, emptyWorkload()])}><Plus size={18} /> Add Another Workload</button>
            </div>
          )}
          <div className="calculator-actions">
            <Button variant="secondary" onClick={() => navigate('/')}>Back to Home</Button>
            <div><Button variant="ghost" onClick={clearAll}>Clear All</Button><Button onClick={calculate} loading={loading}>Calculate My Savings</Button></div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}
export default Calculator
