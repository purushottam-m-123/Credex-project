import { useMemo, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import toast from 'react-hot-toast'
import PageHeader from '../components/dashboard/PageHeader'
import { calculateScenario } from '../utils/calculations'
import { formatCurrency } from '../utils/formatCurrency'
import { formatNumber } from '../utils/formatNumber'

const ScenarioLab = () => {
  const [requests, setRequests] = useState(100000)
  const [inputTokens, setInputTokens] = useState(1000)
  const [outputTokens, setOutputTokens] = useState(500)
  const [cache, setCache] = useState(25)
  const [batch, setBatch] = useState(10)
  const [reduction, setReduction] = useState(15)
  const [growth, setGrowth] = useState(10)
  const [modelFactor, setModelFactor] = useState(0.75)

  const scenarios = useMemo(() => [
    { name: 'Current', ...calculateScenario({ baseCost: 4280, requests: 100000, baseRequests: 100000, inputTokens: 1000, baseInputTokens: 1000, outputTokens: 500, baseOutputTokens: 500, modelCostFactor: 1 }) },
    { name: 'Lower-cost model', ...calculateScenario({ baseCost: 4280, requests: 100000, baseRequests: 100000, inputTokens: 1000, baseInputTokens: 1000, outputTokens: 500, baseOutputTokens: 500, modelCostFactor: modelFactor }) },
    { name: 'Optimization mix', ...calculateScenario({ baseCost: 4280, requests, baseRequests: 100000, inputTokens, baseInputTokens: 1000, outputTokens, baseOutputTokens: 500, cacheEligible: cache, batchEligible: batch, tokenReduction: reduction, modelCostFactor: modelFactor }) },
  ], [requests,inputTokens,outputTokens,cache,batch,reduction,modelFactor])

  const chart = scenarios.map((item) => ({ name: item.name, monthly: item.monthlyCost }))
  const base = scenarios[0].monthlyCost
  return (
    <>
      <PageHeader title="Explore Your AI Cost Scenarios" description="Test optimization strategies before making changes to your infrastructure." actions={<button className="btn btn-primary" type="button" onClick={() => toast.success('Demo scenario saved')}>Save Scenario</button>} />
      <div className="scenario-layout">
        <aside className="dashboard-card scenario-controls">
          <h2>Scenario controls</h2>
          {[
            ['Monthly requests', requests, setRequests, 10000, 300000, 10000],
            ['Input tokens / request', inputTokens, setInputTokens, 100, 5000, 50],
            ['Output tokens / request', outputTokens, setOutputTokens, 50, 2000, 50],
            ['Cacheable input %', cache, setCache, 0, 100, 5],
            ['Batch eligible %', batch, setBatch, 0, 100, 5],
            ['Estimated token reduction %', reduction, setReduction, 0, 60, 5],
            ['Expected usage growth %', growth, setGrowth, 0, 100, 5],
          ].map(([label, value, setter, min, max, step]) => (
            <label className="range-control" key={label}><span><b>{label}</b><strong>{formatNumber(value)}{label.includes('%') ? '%' : ''}</strong></span><input type="range" min={min} max={max} step={step} value={value} onChange={(event) => setter(Number(event.target.value))} /></label>
          ))}
          <label className="range-control"><span><b>Model cost factor</b><strong>{modelFactor.toFixed(2)}x</strong></span><input type="range" min="0.5" max="1.5" step=".05" value={modelFactor} onChange={(event) => setModelFactor(Number(event.target.value))} /></label>
        </aside>
        <section className="scenario-main">
          <div className="dashboard-card"><div className="dashboard-card-head"><div><span>Simulation</span><h2>Scenario comparison</h2></div><span className="demo-badge">DEMO</span></div><div className="dashboard-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" /><YAxis tickFormatter={(value) => `$${formatNumber(value)}`} /><Tooltip formatter={(value) => formatCurrency(value)} /><Bar dataKey="monthly" fill="#635BFF" radius={[8,8,0,0]} /></BarChart></ResponsiveContainer></div></div>
          <div className="scenario-cards">{scenarios.map((item) => <article className="dashboard-card scenario-card" key={item.name}><span>{item.name}</span><strong>{formatCurrency(item.monthlyCost)}<small>/mo</small></strong><p>{formatCurrency(item.annualCost)} annually</p><b>{item.name === 'Current' ? 'Baseline' : `${Math.max(0, ((base - item.monthlyCost) / base) * 100).toFixed(1)}% estimated savings`}</b><small>{formatCurrency(item.costPerRequest)} cost/request · {formatNumber(item.totalTokens)} tokens</small></article>)}</div>
          <div className="dashboard-card assumptions"><h3>What changed?</h3><ul><li>Usage growth is set to {growth}% for planning context.</li><li>Cacheable input and batch eligibility use deterministic illustrative factors.</li><li>Model cost factor is {modelFactor.toFixed(2)}x; no verified provider pricing is assumed.</li><li>These values are simulations, not predictions or guaranteed savings.</li></ul></div>
        </section>
      </div>
    </>
  )
}
export default ScenarioLab
