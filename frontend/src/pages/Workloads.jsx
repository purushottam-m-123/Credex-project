import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Copy, Plus, Search, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '../components/dashboard/PageHeader'
import Modal from '../components/common/Modal'
import { demoWorkloads } from '../data/advancedMockData'
import { formatCurrency } from '../utils/formatCurrency'
import { formatNumber } from '../utils/formatNumber'

const empty = { name: '', project: '', team: '', environment: 'Production', provider: 'OpenAI', model: 'GPT-4.1', task: 'Customer Support', requests: 1000, inputTokens: 500, outputTokens: 200, description: '' }

const Workloads = () => {
  const navigate = useNavigate()
  const [items, setItems] = useState(demoWorkloads)
  const [search, setSearch] = useState('')
  const [provider, setProvider] = useState('All')
  const [task, setTask] = useState('All')
  const [sort, setSort] = useState('cost')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(empty)

  const visible = useMemo(() => items.filter((item) =>
    `${item.name} ${item.project}`.toLowerCase().includes(search.toLowerCase()) &&
    (provider === 'All' || item.provider === provider) &&
    (task === 'All' || item.task === task)
  ).sort((a, b) => sort === 'cost' ? b.cost - a.cost : b.requests - a.requests), [items, search, provider, task, sort])

  const create = (event) => {
    event.preventDefault()
    if (!form.name.trim()) return toast.error('Enter a workload name')
    setItems((value) => [{ ...form, id: crypto.randomUUID(), cost: 0, tags: [] }, ...value])
    setModal(false)
    setForm(empty)
    toast.success('Demo workload added')
  }
  const duplicate = (item) => { setItems((value) => [{ ...item, id: crypto.randomUUID(), name: `${item.name} copy` }, ...value]); toast.success('Workload duplicated') }
  const remove = (item) => { setItems((value) => value.filter((entry) => entry.id !== item.id)); toast.success('Workload removed') }

  return (
    <>
      <PageHeader title="Workloads" description="Manage demo AI workloads, projects, environments, and teams." actions={<button className="btn btn-primary" type="button" onClick={() => setModal(true)}><Plus size={16} /> Create Workload</button>} />
      <section className="dashboard-card">
        <div className="workload-toolbar">
          <label className="search-field"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search workloads..." /></label>
          <select value={provider} onChange={(event) => setProvider(event.target.value)}><option>All</option><option>OpenAI</option><option>Anthropic</option><option>Google Gemini</option></select>
          <select value={task} onChange={(event) => setTask(event.target.value)}><option>All</option><option>Customer Support</option><option>Summarization</option><option>Code Generation</option><option>Content Generation</option><option>Classification</option><option>Extraction</option></select>
          <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="cost">Sort: Cost</option><option value="requests">Sort: Requests</option></select>
        </div>
        <div className="workload-grid">
          {visible.map((item) => (
            <article className="workload-tile" key={item.id}>
              <button className="workload-main" type="button" onClick={() => navigate(`/workloads/${item.id}`)}>
                <div className="workload-title"><span className="provider-dot">{item.provider?.[0]}</span><div><h3>{item.name}</h3><p>{item.project} · {item.environment}</p></div></div>
                <div className="workload-stat"><span>{item.provider}</span><strong>{formatCurrency(item.cost)} <small>/mo</small></strong></div>
                <div className="workload-meta"><span>{formatNumber(item.requests)} requests</span><span>{item.model}</span></div>
              </button>
              <div className="tile-actions"><button type="button" onClick={() => duplicate(item)} title="Duplicate"><Copy size={15} /></button><button type="button" onClick={() => remove(item)} title="Delete"><Trash2 size={15} /></button></div>
            </article>
          ))}
          {!visible.length && <div className="empty-state"><Search size={28} /><h3>No workloads found</h3><p>Try another filter or create a workload.</p><button className="btn btn-primary" type="button" onClick={() => setModal(true)}>Create Workload</button></div>}
        </div>
      </section>
      <Modal open={modal} onClose={() => setModal(false)} title="Create workload">
        <form className="lead-form" onSubmit={create}>
          {['name','project','team'].map((key) => <label key={key}>{key[0].toUpperCase() + key.slice(1)}<input value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} placeholder={key === 'name' ? 'Customer Support Bot' : ''} /></label>)}
          <div className="form-grid modal-form-grid"><label>Environment<select value={form.environment} onChange={(event) => setForm({ ...form, environment: event.target.value })}><option>Development</option><option>Staging</option><option>Production</option></select></label><label>Provider<select value={form.provider} onChange={(event) => setForm({ ...form, provider: event.target.value })}><option>OpenAI</option><option>Anthropic</option><option>Google Gemini</option></select></label><label>Monthly requests<input type="number" min="0" value={form.requests} onChange={(event) => setForm({ ...form, requests: Number(event.target.value) })} /></label><label>Task<select value={form.task} onChange={(event) => setForm({ ...form, task: event.target.value })}>{['Customer Support','Summarization','Classification','Content Generation','Code Generation','Extraction'].map((item) => <option key={item}>{item}</option>)}</select></label></div>
          <label>Description<textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
          <button className="btn btn-primary full-width" type="submit">Create Demo Workload</button>
        </form>
      </Modal>
    </>
  )
}
export default Workloads
