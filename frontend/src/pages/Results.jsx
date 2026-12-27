import { useMemo, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { BarChart3, Copy, Share2, Mail, RotateCcw, Check, AlertTriangle, ChevronDown } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts'
import toast from 'react-hot-toast'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Container from '../components/layout/Container'
import Card from '../components/common/Card'
import Badge from '../components/common/Badge'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import { mockAnalysis } from '../data/mockData'
import { formatCurrency } from '../utils/formatCurrency'
import { formatNumber } from '../utils/formatNumber'
import { createReport } from '../services/reportService'
import { submitLead } from '../services/leadService'

const OpportunityIcon = ({ type }) => type === 'model' ? <BarChart3 size={19} /> : type === 'cache' ? <RotateCcw size={19} /> : type === 'batch' ? <Share2 size={19} /> : <Mail size={19} />

const Results = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const analysis = location.state?.analysis || mockAnalysis
  const [saveOpen, setSaveOpen] = useState(false)
  const [lead, setLead] = useState({ email: '', name: '', company: '', role: '', monthlySpendBand: '', consent: false })
  const [leadError, setLeadError] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(null)
  const chartData = analysis.chart || [{ name: 'Monthly spend', current: analysis.summary?.currentMonthly || 0, optimized: analysis.summary?.optimizedMonthly || 0 }]
  const summary = analysis.summary || {}

  const chartDescription = useMemo(() =>
    `Comparison of current monthly cost and optimized monthly cost. Current: ${formatCurrency(summary.currentMonthly)}; optimized: ${formatCurrency(summary.optimizedMonthly)}.`,
  [summary])

  const copyLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Report link copied')
    } catch {
      toast.error('Unable to copy the link')
    }
  }
  const saveReport = async (event) => {
    event.preventDefault()
    setLeadError('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
      setLeadError('Enter a valid email address.')
      return
    }
    if (!lead.consent) {
      setLeadError('Consent is required to email the report.')
      return
    }
    setSaving(true)
    try {
      const report = await createReport(analysis, lead)
      await submitLead({ ...lead, reportReference: report.slug })
      setSaved(report)
    } catch (error) {
      setLeadError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="results-page">
        <Container>
          {analysis.isMock && <div className="mock-banner"><InfoIcon /> Development mock analysis — values are illustrative and not verified pricing.</div>}
          <header className="results-header">
            <div><Badge tone="purple">Analysis report</Badge><h1>Your AI Cost Optimization Report</h1><p>Here is what your current AI workload may cost and where optimization opportunities may exist.</p></div>
            <Button variant="secondary" onClick={() => navigate('/calculator')}><RotateCcw size={17} /> Recalculate</Button>
          </header>
          {(summary.monthlySavings || 0) > 1000 && (
            <div className="mock-banner">Meterline can help capture additional savings through a structured review of the verified workload levers, after provider data is confirmed.</div>
          )}
          {(summary.monthlySavings || 0) < 50 && (
            <div className="catalog-warning">Meaningful savings may be limited for this setup or because verified pricing is incomplete. The price-drop notification signup can be offered after backend notification support is configured.</div>
          )}
          <section className="summary-grid" aria-label="Cost summary">
            {[
              ['Current Monthly Spend', summary.currentMonthly, 'neutral'],
              ['Optimized Monthly Spend', summary.optimizedMonthly, 'purple'],
              ['Potential Monthly Savings', summary.monthlySavings, 'green'],
              ['Potential Annual Savings', summary.annualSavings, 'blue'],
            ].map(([label, value, tone]) => (
              <Card className="summary-card" key={label}><span>{label}</span><strong className={`summary-value tone-${tone}`}>{formatCurrency(value)}</strong>{tone === 'green' && <small>{summary.savingsPercent || 0}% illustration</small>}</Card>
            ))}
          </section>

          <section className="results-grid">
            <Card className="chart-card">
              <div className="card-heading"><div><span>Cost comparison</span><h2>Monthly Spend</h2></div><Badge tone="neutral">USD</Badge></div>
              <div className="chart-wrap" role="img" aria-label={chartDescription}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" tickLine={false} axisLine={false} />
                    <YAxis tickFormatter={(value) => `$${formatNumber(value)}`} tickLine={false} axisLine={false} />
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Legend />
                    <Bar name="Current Monthly Cost" dataKey="current" fill="#94A3B8" radius={[7, 7, 0, 0]} />
                    <Bar name="Optimized Monthly Cost" dataKey="optimized" fill="#635BFF" radius={[7, 7, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card className="pricing-preview">
              <div className="card-heading"><div><span>Pricing transparency</span><h2>Key assumptions</h2></div></div>
              <div className="assumption-list">
                <div><span>Source</span><strong>{analysis.pricing?.source || 'Not supplied'}</strong></div>
                <div><span>Last updated</span><strong>{analysis.pricing?.updatedAt || 'Not supplied'}</strong></div>
                <div><span>Currency</span><strong>USD</strong></div>
              </div>
              {(!analysis.pricing?.updatedAt || analysis.pricing.updatedAt === 'Not supplied') && <div className="warning-line"><AlertTriangle size={16} /> Pricing data is missing or illustrative.</div>}
            </Card>
          </section>

          <section className="section-block">
            <div className="card-heading"><div><span>Comparison</span><h2>Model alternatives</h2></div></div>
            <Card className="table-card">
              <div className="table-scroll">
                <table>
                  <thead><tr><th>Model</th><th>Provider</th><th>Estimated Monthly Cost</th><th>Cost Difference</th><th>Quality Fit</th><th>Recommendation</th></tr></thead>
                  <tbody>{(analysis.models || []).map((row) => (
                    <tr key={row.model}><td><strong>{row.model}</strong></td><td>{row.provider}</td><td>{formatCurrency(row.cost)}</td><td className={row.difference < 0 ? 'success-text' : ''}>{row.difference ? `${row.difference < 0 ? '-' : '+'}${formatCurrency(Math.abs(row.difference))}` : '—'}</td><td>{row.quality}</td><td><Badge tone={row.status === 'recommended' ? 'green' : row.status === 'lower' ? 'blue' : 'neutral'}>{row.recommendation}</Badge></td></tr>
                  ))}</tbody>
                </table>
              </div>
            </Card>
          </section>

          <section className="section-block">
            <div className="card-heading"><div><span>Opportunities</span><h2>Where savings may exist</h2></div></div>
            <div className="opportunity-grid">
              {(analysis.opportunities || []).map((item) => (
                <Card className="opportunity-card" key={item.title}>
                  <div className="opportunity-head"><span className="feature-icon"><OpportunityIcon type={item.type} /></span><Badge tone="blue">{item.confidence}</Badge></div>
                  <h3>{item.title}</h3><p>{item.explanation}</p><strong className="impact">{item.impact}</strong>
                  <small>Assumption: {item.assumptions}</small>
                </Card>
              ))}
            </div>
          </section>

          <section className="section-block">
            <div className="card-heading"><div><span>Workload detail</span><h2>Per-workload breakdown</h2></div></div>
            <div className="breakdown-list">
              {(analysis.workloads || []).map((item, index) => <details className="breakdown-card" key={`${item.name}-${index}`} open={index === 0}><summary><span><strong>{item.name}</strong><small>{item.provider} · {item.model}</small></span><ChevronDown size={18} /></summary><div className="breakdown-body"><div><span>Requests</span><strong>{formatNumber(item.requests)}</strong></div><div><span>Input tokens</span><strong>{formatNumber(item.inputTokens)}</strong></div><div><span>Output tokens</span><strong>{formatNumber(item.outputTokens)}</strong></div><div><span>Current cost</span><strong>{formatCurrency(item.currentCost)}</strong></div><div><span>Optimized cost</span><strong>{formatCurrency(item.optimizedCost)}</strong></div><div className="breakdown-opps"><span>Identified opportunities</span><strong>{(item.opportunities || []).join(', ') || 'None supplied'}</strong></div></div></details>)}
            </div>
          </section>

          <section className="result-actions">
            <Button variant="secondary" onClick={() => navigate('/calculator')}><RotateCcw size={17} /> Recalculate</Button>
            <div><Button variant="secondary" onClick={() => setSaveOpen(true)}>Save My Report</Button><Button onClick={() => navigate('/calculator')}>Start New Analysis</Button></div>
          </section>
        </Container>
      </main>
      <Footer />

      <Modal open={saveOpen} onClose={() => !saving && setSaveOpen(false)} title={saved ? 'Your Report Is Saved' : 'Your Report Is Ready to Save'}>
        {saved ? (
          <div className="save-success">
            <span className="success-icon"><Check size={22} /></span><p>The report was created in mock mode. Your private lead details are not shown on the public report.</p>
            <div className="save-link"><span>{saved.reportUrl}</span><Button variant="secondary" onClick={() => copyLink(saved.reportUrl)}><Copy size={16} /> Copy Link</Button></div>
            <Link to={`/report/${saved.slug}`}><Button>Open Public Report</Button></Link>
          </div>
        ) : (
          <form className="lead-form" onSubmit={saveReport} noValidate>
            <p>Enter your email to receive a link to your AI cost optimization report.</p>
            <label>Email address (required)<input type="email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} placeholder="you@company.com" /></label>
            <label>Name (optional)<input value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} placeholder="Alex Morgan" /></label>
            <label>Company name (optional)<input value={lead.company} onChange={(e) => setLead({ ...lead, company: e.target.value })} placeholder="Acme AI" /></label>
            <label>Role (optional)<input value={lead.role} onChange={(e) => setLead({ ...lead, role: e.target.value })} placeholder="Engineering leader" /></label>
            <label>Monthly LLM spend band (optional)<select value={lead.monthlySpendBand} onChange={(e) => setLead({ ...lead, monthlySpendBand: e.target.value })}><option value="">Select a range</option><option>Under $500</option><option>$500-$2,000</option><option>$2,000-$10,000</option><option>$10,000+</option></select></label>
            <label className="consent-row"><input type="checkbox" checked={lead.consent} onChange={(e) => setLead({ ...lead, consent: e.target.checked })} /> I consent to receiving this report by email.</label>
            {leadError && <div className="form-error" role="alert">{leadError}</div>}
            <p className="privacy-note">Only public report fields are shown publicly. Email addresses and internal database IDs remain private.</p>
            <Button type="submit" loading={saving} className="full-width">Save &amp; Email My Report</Button>
          </form>
        )}
      </Modal>
    </>
  )
}

const InfoIcon = () => <AlertTriangle size={16} />
export default Results
