import { useMemo, useState } from 'react'
import PageHeader from '../components/dashboard/PageHeader'
import { formatCurrency } from '../utils/formatCurrency'

const BudgetPlanner = () => {
  const [budget, setBudget] = useState(18000)
  const [threshold, setThreshold] = useState(75)
  const current = 15920
  const utilization = budget ? current / budget * 100 : 0
  const status = useMemo(() => utilization >= 100 ? 'Exceeded' : utilization >= threshold ? 'Approaching limit' : 'Normal', [utilization,threshold])
  return (
    <>
      <PageHeader title="Take Control of Your AI Budget" description="Configure demo budgets and understand simulated utilization." actions={<button className="btn btn-primary" type="button">Save Budget</button>} />
      <div className="metrics-grid"><article className="metric-card"><span>Monthly budget</span><strong>{formatCurrency(budget)}</strong></article><article className="metric-card"><span>Current spending</span><strong>{formatCurrency(current)}</strong></article><article className="metric-card"><span>Remaining</span><strong>{formatCurrency(Math.max(0,budget-current))}</strong></article><article className="metric-card"><span>Utilization</span><strong>{utilization.toFixed(1)}%</strong></article></div>
      <div className="dashboard-grid two-one">
        <section className="dashboard-card"><div className="dashboard-card-head"><div><span>Budget progress</span><h2>Monthly allocation</h2></div><span className={`status-badge ${status === 'Normal' ? 'success' : 'warning'}`}>{status}</span></div><div className="budget-progress"><div style={{ width: `${Math.min(100,utilization)}%` }} /></div><p>{utilization < 100 ? `${formatCurrency(budget-current)} remains in this demo monthly budget.` : 'Demo spending exceeds the configured budget.'}</p></section>
        <aside className="dashboard-card scenario-controls"><h2>Threshold settings</h2><label>Monthly budget (USD)<input type="number" min="0" value={budget} onChange={(event) => setBudget(Number(event.target.value))} /></label><label>Warning threshold<select value={threshold} onChange={(event) => setThreshold(Number(event.target.value))}><option value="50">50%</option><option value="75">75%</option><option value="90">90%</option><option value="100">100%</option></select></label></aside>
      </div>
      <div className="dashboard-card assumptions"><h3>Budget insight</h3><p>{utilization >= 100 ? 'At the current demo spending rate, the monthly budget is exceeded.' : utilization >= threshold ? 'Demo spending is approaching the configured warning threshold.' : 'Demo spending remains within the configured warning threshold.'} Persistent budgets and notifications require backend integration.</p></div>
    </>
  )
}
export default BudgetPlanner
