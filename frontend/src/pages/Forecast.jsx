import { useMemo, useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import PageHeader from '../components/dashboard/PageHeader'
import { projectForecast } from '../utils/calculations'
import { formatCurrency } from '../utils/formatCurrency'

const Forecast = () => {
  const [requestGrowth, setRequestGrowth] = useState(8)
  const [inputGrowth, setInputGrowth] = useState(5)
  const [outputGrowth, setOutputGrowth] = useState(4)
  const [pricingChange, setPricingChange] = useState(0)
  const [cacheAdoption, setCacheAdoption] = useState(20)
  const projections = useMemo(() => projectForecast(15920, { requestGrowth, inputGrowth, outputGrowth, pricingChange, cacheAdoption }), [requestGrowth,inputGrowth,outputGrowth,pricingChange,cacheAdoption])
  const chart = projections.map((item) => ({ name: `${item.month}m`, projected: item.projected, baseline: item.baseline, lower: item.projected * .92, upper: item.projected * 1.12 }))
  return (
    <>
      <PageHeader title="Understand Your Future AI Spending" description="Deterministic demo projections, clearly separated from AI predictions." />
      <div className="metrics-grid forecast-metrics">
        {[
          ['Current', 15920],
          ['Next month', projections[0].projected],
          ['Three months', projections[1].projected],
          ['Six months', projections[2].projected],
          ['Annual', projections[3].projected],
        ].map(([label, value]) => (
          <article className="metric-card" key={label}>
            <span>{label} spending</span>
            <strong>{formatCurrency(value)}</strong>
          </article>
        ))}
      </div>
      <div className="dashboard-grid forecast-layout">
        <section className="dashboard-card"><div className="dashboard-card-head"><div><span>Projection</span><h2>Baseline and optimized</h2></div></div><div className="dashboard-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chart}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" /><YAxis /><Tooltip formatter={(value) => formatCurrency(value)} /><Area type="monotone" dataKey="lower" stackId="range" stroke="none" fill="#EEF2FF" /><Area type="monotone" dataKey="upper" stackId="range" stroke="#635BFF" fill="#EEF2FF" /><Area type="monotone" dataKey="baseline" stroke="#94A3B8" fill="none" /></AreaChart></ResponsiveContainer></div></section>
        <aside className="dashboard-card scenario-controls"><h2>Forecast assumptions</h2>{[
          ['Monthly request growth',requestGrowth,setRequestGrowth],['Input token growth',inputGrowth,setInputGrowth],['Output token growth',outputGrowth,setOutputGrowth],['Model pricing change',pricingChange,setPricingChange],['Caching adoption',cacheAdoption,setCacheAdoption]
        ].map(([label,value,setter]) => <label className="range-control" key={label}><span><b>{label}</b><strong>{value}%</strong></span><input type="range" min="-20" max="100" value={value} onChange={(event) => setter(Number(event.target.value))} /></label>)}</aside>
      </div>
      <div className="dashboard-card assumptions"><h3>Projection method</h3><p>This is a linear, compound-assumption forecast based on user-supplied rates. It is not an AI prediction. Scenario estimates use the same demo baseline and are illustrative only.</p></div>
    </>
  )
}
export default Forecast
