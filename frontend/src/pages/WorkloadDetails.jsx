import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Lightbulb } from 'lucide-react'
import PageHeader from '../components/dashboard/PageHeader'
import { demoWorkloads, demoTrends } from '../data/advancedMockData'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { formatCurrency } from '../utils/formatCurrency'
import { formatNumber } from '../utils/formatNumber'

const WorkloadDetails = () => {
  const { id } = useParams()
  const item = demoWorkloads.find((entry) => entry.id === id) || demoWorkloads[0]
  return (
    <>
      <Link className="back-link" to="/workloads"><ArrowLeft size={15} /> Back to Workloads</Link>
      <PageHeader title={item.name} description={`${item.project} · ${item.team} · ${item.environment}`} />
      <div className="metrics-grid workload-detail-metrics">
        {[['Monthly cost', formatCurrency(item.cost)],['Requests', formatNumber(item.requests)],['Input tokens', formatNumber(item.inputTokens)],['Cost / request', `$${(item.cost / item.requests).toFixed(3)}`]].map(([label, value]) => <article className="metric-card" key={label}><span>{label}</span><strong>{value}</strong></article>)}
      </div>
      <div className="dashboard-grid two-one">
        <section className="dashboard-card"><div className="dashboard-card-head"><div><span>Historical cost</span><h2>Demo trend</h2></div></div><div className="dashboard-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={demoTrends}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="date" /><YAxis /><Tooltip /><Line type="monotone" dataKey="current" stroke="#635BFF" strokeWidth={3} /></LineChart></ResponsiveContainer></div></section>
        <section className="dashboard-card"><div className="dashboard-card-head"><div><span>Configuration</span><h2>Workload settings</h2></div></div><dl className="detail-list"><div><dt>Provider</dt><dd>{item.provider}</dd></div><div><dt>Model</dt><dd>{item.model}</dd></div><div><dt>Task</dt><dd>{item.task}</dd></div><div><dt>Environment</dt><dd>{item.environment}</dd></div></dl></section>
      </div>
      <section className="dashboard-card recommendation-panel"><div className="recommendation-icon"><Lightbulb size={20} /></div><div><h3>Model and caching opportunities</h3><p>Based on workload-level statistics only. Potential alternatives and caching eligibility require backend metadata and validation.</p></div><Link className="btn btn-secondary" to="/models">Compare Models</Link></section>
    </>
  )
}
export default WorkloadDetails
