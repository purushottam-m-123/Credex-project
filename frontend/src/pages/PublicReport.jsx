import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Copy, Printer, Share2, AlertTriangle } from 'lucide-react'
import toast from 'react-hot-toast'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Container from '../components/layout/Container'
import Card from '../components/common/Card'
import Badge from '../components/common/Badge'
import Button from '../components/common/Button'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorState from '../components/common/ErrorState'
import { getPublicReport } from '../services/reportService'
import { formatCurrency } from '../utils/formatCurrency'

const PublicReport = () => {
  const { slug } = useParams()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const load = () => {
    setLoading(true)
    setError('')
    getPublicReport(slug).then(setReport).catch((reason) => setError(reason.message)).finally(() => setLoading(false))
  }
  useEffect(load, [slug])

  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); toast.success('Link copied') } catch { toast.error('Unable to copy the link') }
  }
  const share = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: 'AI Cost Optimization Report', url: window.location.href }) } catch { return }
    } else {
      copy()
    }
  }

  return (
    <>
      <Navbar />
      <main className="public-report">
        <Container>
          {loading && <LoadingSpinner label="Loading public report" />}
          {!loading && error && <ErrorState title={slug === 'not-found' ? 'Report not found' : 'Unable to load report'} message={error} onRetry={load} />}
          {!loading && report && (
            <>
              <header className="public-header">
                <div><Badge tone="purple">Public report</Badge><h1>AI Cost Optimization Report</h1><p>Report date: {report.reportDate}</p></div>
                <div className="share-actions"><Button variant="secondary" onClick={copy}><Copy size={16} /> Copy Link</Button><Button variant="secondary" onClick={share}><Share2 size={16} /> Share</Button><Button variant="secondary" onClick={() => window.print()}><Printer size={16} /> Print Report</Button></div>
              </header>
              {report.isMock && <div className="mock-banner"><AlertTriangle size={16} /> Development mock report — illustrative values, not verified customer results or pricing.</div>}
              <section className="summary-grid">
                {[
                  ['Total monthly spend', report.summary.currentMonthly],
                  ['Optimized monthly spend', report.summary.optimizedMonthly],
                  ['Potential monthly savings', report.summary.monthlySavings],
                  ['Potential annual savings', report.summary.annualSavings],
                ].map(([label, value]) => <Card className="summary-card" key={label}><span>{label}</span><strong>{formatCurrency(value)}</strong></Card>)}
              </section>
              <section className="section-block"><div className="card-heading"><div><span>Alternatives</span><h2>Model recommendations</h2></div></div><div className="public-cards">{(report.models || []).map((item) => <Card key={item.model}><Badge tone={item.status === 'recommended' ? 'green' : 'neutral'}>{item.recommendation}</Badge><h3>{item.model}</h3><p>{item.provider}</p><strong>{formatCurrency(item.cost)} / month</strong></Card>)}</div></section>
              <section className="section-block"><div className="card-heading"><div><span>Workloads</span><h2>Workload summary</h2></div></div><div className="public-cards">{(report.workloads || []).map((item) => <Card key={item.name}><h3>{item.name}</h3><p>{item.provider} · {item.model}</p><div className="public-workload-values"><span>{item.requests?.toLocaleString()} requests</span><strong>{formatCurrency(item.optimizedCost)} optimized</strong></div></Card>)}</div></section>
              <section className="section-block"><div className="card-heading"><div><span>Opportunities</span><h2>Optimization opportunities</h2></div></div><div className="opportunity-grid">{(report.opportunities || []).map((item) => <Card className="opportunity-card" key={item.title}><h3>{item.title}</h3><p>{item.explanation}</p><strong className="impact">{item.impact}</strong><small>{item.assumptions}</small></Card>)}</div></section>
              <section className="section-block"><Card className="pricing-public"><div className="card-heading"><div><span>Pricing assumptions</span><h2>Source and limitations</h2></div></div><div className="assumption-list"><div><span>Source</span><strong>{report.pricing?.source}</strong></div><div><span>Last updated</span><strong>{report.pricing?.updatedAt}</strong></div><div><span>Caching</span><strong>{report.pricing?.cache}</strong></div><div><span>Batch</span><strong>{report.pricing?.batch}</strong></div></div></Card></section>
              <div className="public-cta"><div><h2>Calculate Your Own Savings</h2><p>Explore your own workloads and compare estimated costs.</p></div><Link to="/calculator"><Button>Calculate My Savings</Button></Link></div>
            </>
          )}
        </Container>
      </main>
      <Footer />
    </>
  )
}
export default PublicReport
