import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import PageHeader from '../components/dashboard/PageHeader'
import { demoWorkloads } from '../data/advancedMockData'
import { formatNumber } from '../utils/formatNumber'

const TokenInsights = () => {
  const totals = demoWorkloads.reduce((sum,item)=>({input:sum.input+item.requests*item.inputTokens,output:sum.output+item.requests*item.outputTokens}),{input:0,output:0})
  const pie=[{name:'Input tokens',value:totals.input,color:'#635BFF'},{name:'Output tokens',value:totals.output,color:'#0EA5E9'}]
  return (
    <>
      <PageHeader title="Understand Where Your Tokens Go" description="Workload-level demo statistics only. Prompt content is not inspected." />
      <div className="metrics-grid"><article className="metric-card"><span>Total input tokens</span><strong>{formatNumber(totals.input)}</strong></article><article className="metric-card"><span>Total output tokens</span><strong>{formatNumber(totals.output)}</strong></article><article className="metric-card"><span>Average total / request</span><strong>{formatNumber((totals.input+totals.output)/365000)}</strong></article><article className="metric-card"><span>Input/output ratio</span><strong>{(totals.input/totals.output).toFixed(1)}x</strong></article></div>
      <div className="dashboard-grid two-one"><section className="dashboard-card"><div className="dashboard-card-head"><div><span>Token distribution</span><h2>Input vs output</h2></div></div><div className="donut-chart"><ResponsiveContainer width="100%" height="260"><PieChart><Pie data={pie} dataKey="value" innerRadius={65} outerRadius={95}>{pie.map((item)=><Cell key={item.name} fill={item.color}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div></section><section className="dashboard-card"><div className="dashboard-card-head"><div><span>By workload</span><h2>Total token consumption</h2></div></div><div className="dashboard-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={demoWorkloads.map((item)=>({...item,total:item.requests*(item.inputTokens+item.outputTokens)}))}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name" hide/><YAxis/><Tooltip/><Bar dataKey="total" fill="#635BFF" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></div></section></div>
      <div className="dashboard-card assumptions"><h3>Token insights</h3><ul><li>RAG and summarization workloads have the highest modeled input token volume.</li><li>Repeated prompt patterns may be suitable for caching where provider support exists.</li><li>High output averages should be reviewed for unnecessarily lengthy responses.</li><li>No prompt content is available; these findings are workload-statistics only.</li></ul></div>
    </>
  )
}
export default TokenInsights
