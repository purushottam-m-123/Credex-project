import { useMemo, useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import PageHeader from '../components/dashboard/PageHeader'
import { demoTrends, demoWorkloads } from '../data/advancedMockData'
import { formatCurrency } from '../utils/formatCurrency'
import { formatNumber } from '../utils/formatNumber'

const Analytics = () => {
  const [range,setRange] = useState('30')
  const [provider,setProvider] = useState('All')
  const [environment,setEnvironment] = useState('All')
  const visible = useMemo(() => demoWorkloads.filter((item) => (provider === 'All' || item.provider === provider) && (environment === 'All' || item.environment === environment)), [provider,environment])
  return (
    <>
      <PageHeader title="Advanced Cost and Usage Analytics" description="Demo analytics filtered by available workload metadata." />
      <div className="analytics-filters"><select value={range} onChange={(event)=>setRange(event.target.value)}><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select><select value={provider} onChange={(event)=>setProvider(event.target.value)}><option>All</option><option>OpenAI</option><option>Anthropic</option><option>Google Gemini</option></select><select value={environment} onChange={(event)=>setEnvironment(event.target.value)}><option>All</option><option>Development</option><option>Staging</option><option>Production</option></select><span>{range} day view · {visible.length} workloads</span></div>
      <div className="dashboard-grid two-one"><section className="dashboard-card"><div className="dashboard-card-head"><div><span>Daily requests</span><h2>Usage trend</h2></div></div><div className="dashboard-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={demoTrends}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="date"/><YAxis/><Tooltip/><Line dataKey="current" stroke="#635BFF" strokeWidth={3}/></LineChart></ResponsiveContainer></div></section><section className="dashboard-card"><div className="dashboard-card-head"><div><span>Efficiency</span><h2>Cost metrics</h2></div></div><div className="efficiency-list"><div><span>Avg. cost / 1K requests</span><strong>$43.62</strong></div><div><span>Avg. cost / workload</span><strong>$2,653</strong></div><div><span>Cost / million input tokens</span><strong>Unavailable</strong></div><div><span>Cost / million output tokens</span><strong>Unavailable</strong></div></div></section></div>
      <section className="dashboard-card"><div className="dashboard-card-head"><div><span>Cost analytics</span><h2>By workload</h2></div></div><div className="dashboard-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={visible}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis/><Tooltip formatter={(value)=>formatCurrency(value)} /><Bar dataKey="cost" fill="#635BFF" radius={[7,7,0,0]} /></BarChart></ResponsiveContainer></div></section>
      {!visible.length && <div className="empty-state"><h3>No analytics data</h3><p>Adjust filters or connect workload data.</p></div>}
    </>
  )
}
export default Analytics
