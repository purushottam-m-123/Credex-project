import { Link } from 'react-router-dom'
import { useState } from 'react'
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Activity, ArrowUpRight, Bot, Gauge, Plus, Zap } from 'lucide-react'
import PageHeader from '../components/dashboard/PageHeader'
import MetricCard from '../components/dashboard/MetricCard'
import Modal from '../components/common/Modal'
import { demoTrends, demoWorkloads } from '../data/advancedMockData'
import { formatCurrency } from '../utils/formatCurrency'
import { formatNumber } from '../utils/formatNumber'

const providerData = [
  { name: 'OpenAI', value: 6490, color: '#635BFF' },
  { name: 'Anthropic', value: 4170, color: '#0EA5E9' },
  { name: 'Google', value: 4400, color: '#16A34A' },
  { name: 'Other', value: 860, color: '#94A3B8' },
]

const Dashboard = () => {
  const [onboardingOpen, setOnboardingOpen] = useState(() => localStorage.getItem('meterline-onboarding') !== 'done')
  const [step, setStep] = useState(0)
  const finishOnboarding = () => {
    localStorage.setItem('meterline-onboarding', 'done')
    setOnboardingOpen(false)
  }
  const onboardingSteps = [
    ['Choose your business type', 'Startup or product team', 'SaaS'],
    ['Select an AI provider', 'Choose a provider to begin', 'OpenAI'],
    ['Add your first workload', 'Name the workload you want to analyze', 'Customer Support Bot'],
    ['Configure monthly usage', 'Estimates can be updated later', '100,000 requests'],
  ]
  return (
  <>
    <Modal open={onboardingOpen} onClose={finishOnboarding} title="Welcome to Meterline">
      <div className="onboarding">
        <div className="onboarding-progress">{onboardingSteps.map((_, index) => <i key={index} className={index <= step ? 'active' : ''} />)}</div>
        <span>Step {step + 1} of {onboardingSteps.length}</span>
        <h3>{onboardingSteps[step][0]}</h3>
        <p>{onboardingSteps[step][1]}</p>
        <div className="onboarding-choice">{onboardingSteps[step][2]}</div>
        <div className="onboarding-actions"><button className="btn btn-ghost" type="button" onClick={finishOnboarding}>Skip onboarding</button><button className="btn btn-primary" type="button" onClick={() => step === onboardingSteps.length - 1 ? finishOnboarding() : setStep((value) => value + 1)}>{step === onboardingSteps.length - 1 ? 'Open dashboard' : 'Continue'}</button></div>
      </div>
    </Modal>
    <PageHeader title="AI Cost Overview" description="A demo intelligence view of spending, usage, and optimization opportunities." actions={<Link className="btn btn-primary" to="/calculator"><Plus size={16} /> New Analysis</Link>} />
    <div className="metrics-grid">
      <MetricCard title="Total Monthly AI Spend" value="$15,920" change="Baseline" note="Illustrative monthly demo spend" icon={Gauge} />
      <MetricCard title="Annualized Spend" value="$191,040" change="Baseline" note="Monthly spend multiplied by twelve" icon={Activity} />
      <MetricCard title="Optimized Spend" value="$11,144" change="-30%" note="Illustrative optimized scenario" icon={Zap} tone="green" />
      <MetricCard title="Potential Savings" value="$4,776" change="+30%" note="Difference from the demo baseline" icon={ArrowUpRight} tone="blue" />
      <MetricCard title="API Requests" value="365K" change="Volume" note="Sum of workload requests" icon={Bot} />
      <MetricCard title="Input Tokens" value="1.9B" change="Demo" note="Workload-level estimate" icon={Activity} />
      <MetricCard title="Output Tokens" value="420M" change="Demo" note="Workload-level estimate" icon={Activity} />
      <MetricCard title="Avg. Cost / 1K" value="$43.62" change="Baseline" note="Illustrative only" icon={Gauge} tone="green" />
    </div>
    <div className="dashboard-grid two-one">
      <section className="dashboard-card chart-card-dashboard">
        <div className="dashboard-card-head"><div><span>Spending trend</span><h2>Current vs previous period</h2></div><select aria-label="Trend range"><option>Last 30 days</option><option>Last 7 days</option><option>Last 90 days</option><option>Custom range</option></select></div>
        <div className="dashboard-chart" role="img" aria-label="Daily demo spending trend">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={demoTrends}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--chart-grid)" />
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Area type="monotone" dataKey="previous" name="Previous period" stroke="#94A3B8" fill="#F1F5F9" />
              <Area type="monotone" dataKey="current" name="Current period" stroke="#635BFF" fill="#EEF2FF" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section className="dashboard-card">
        <div className="dashboard-card-head"><div><span>Provider mix</span><h2>Monthly spend</h2></div></div>
        <div className="donut-chart">
          <ResponsiveContainer width="100%" height="220">
            <PieChart><Pie data={providerData} dataKey="value" innerRadius={58} outerRadius={82} paddingAngle={3}>{providerData.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip formatter={(value) => formatCurrency(value)} /></PieChart>
          </ResponsiveContainer>
        </div>
        <div className="provider-list">{providerData.map((item) => <div key={item.name}><span><i style={{ background: item.color }} />{item.name}</span><strong>{formatCurrency(item.value)}</strong></div>)}</div>
      </section>
    </div>
    <div className="dashboard-grid two-one">
      <section className="dashboard-card">
        <div className="dashboard-card-head"><div><span>Model ranking</span><h2>Highest-spend models</h2></div><Link to="/models">View all</Link></div>
        <div className="table-scroll"><table className="dashboard-table"><thead><tr><th>Model</th><th>Requests</th><th>Monthly cost</th><th>Share</th></tr></thead><tbody>{demoWorkloads.slice(0, 5).map((item, index) => <tr key={item.id}><td><strong>{item.model}</strong><small>{item.provider}</small></td><td>{formatNumber(item.requests)}</td><td>{formatCurrency(item.cost)}</td><td>{[27,21,18,14,12][index]}%</td></tr>)}</tbody></table></div>
      </section>
      <section className="dashboard-card">
        <div className="dashboard-card-head"><div><span>Recent activity</span><h2>Workspace updates</h2></div></div>
        <div className="activity-list">
          {['Production scenario generated', 'Budget threshold updated', 'December report saved', 'Code Assistant workload updated'].map((item, index) => <div key={item}><span className="activity-dot" /><div><strong>{item}</strong><small>{index + 1} hour{index ? 's' : ''} ago · Demo</small></div></div>)}
        </div>
      </section>
    </div>
    <section className="quick-actions"><div><span>Quick actions</span><h2>Continue optimizing</h2></div>{[['New Analysis','/calculator'],['Add Workload','/workloads'],['Compare Models','/models'],['Create Scenario','/scenarios'],['Generate Report','/reports']].map(([label, path]) => <Link key={path} to={path}><Plus size={16} />{label}</Link>)}</section>
  </>
  )
}
export default Dashboard
