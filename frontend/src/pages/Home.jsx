import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, BarChart3, Bot, Repeat2, ChevronDown, CircleDollarSign,
  Clock3, CloudCog, FileText, Gauge, Layers3, ShieldCheck, Sparkles, Zap,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Container from '../components/layout/Container'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import Badge from '../components/common/Badge'
import { mockAnalysis } from '../data/mockData'
import { formatCurrency } from '../utils/formatCurrency'

const Home = () => {
  const [openFaq, setOpenFaq] = useState(0)
  const faqs = [
    ['What is Meterline?', 'Meterline is an LLM cost-analysis frontend that organizes workload usage, compares available models, and presents optimization opportunities. Backend analysis is required for authoritative results.'],
    ['How does the cost calculator work?', 'You enter workload volume and token estimates, and Meterline sends that data to an analysis API. In development, clearly labeled mock data is used instead.'],
    ['Which LLM providers are supported?', 'The interface supports OpenAI, Anthropic, Google Gemini, and additional providers when model metadata is supplied by the backend.'],
    ['Does optimizing costs affect AI response quality?', 'It may. Recommendations should be tested against your actual tasks and quality requirements; the frontend never guarantees quality or savings.'],
    ['Can I share my report?', 'When the backend creates a public report successfully, the product generates a share link and provides copy/share actions.'],
    ['Is my data private?', 'Workload data should be handled by the future backend under its privacy and security controls. Public reports must not expose private customer fields or internal IDs.'],
    ['Do I need an account?', 'No mandatory account is required to run or share an analysis in this frontend.'],
  ]

  return (
    <>
      <Navbar />
      <main>
        <section className="hero-section">
          <Container className="hero-grid">
            <div className="hero-copy">
              <div className="trust-label"><ShieldCheck size={15} /> Built for AI-powered businesses</div>
              <h1>Stop Overpaying for AI. <span>Optimize Every Token.</span></h1>
              <p>Your AI infrastructure shouldn't cost more than it needs to. Analyze your LLM usage, compare model alternatives, and discover measurable opportunities to reduce your API spending.</p>
              <div className="hero-actions">
                <Link to="/calculator"><Button>Calculate My Savings <ArrowRight size={17} /></Button></Link>
                <Button variant="secondary" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>Explore How It Works</Button>
              </div>
              <div className="hero-proof"><span><Zap size={15} /> No account required</span><span><ShieldCheck size={15} /> Transparent assumptions</span></div>
            </div>
            <div className="hero-preview" aria-label="Illustrative analytics dashboard preview">
              <div className="preview-head">
                <div><span className="preview-kicker">Cost overview</span><strong>Monthly AI spend</strong></div>
                <Badge tone="purple">Demo preview</Badge>
              </div>
              <div className="preview-spend">
                <div><span>Current spend</span><strong>{formatCurrency(mockAnalysis.summary.currentMonthly)}</strong></div>
                <div className="preview-arrow"><ArrowRight size={18} /></div>
                <div><span>Optimized</span><strong className="success-text">{formatCurrency(mockAnalysis.summary.optimizedMonthly)}</strong></div>
              </div>
              <div className="preview-chart" aria-label="Illustrative monthly spend comparison">
                <div className="chart-grid"><i /><i /><i /><i /></div>
                <div className="bar bar-current" style={{ height: '82%' }}><span>Current</span></div>
                <div className="bar bar-optimized" style={{ height: '46%' }}><span>Optimized</span></div>
              </div>
              <div className="preview-footer">
                <span>Illustrative potential savings</span><strong>{formatCurrency(mockAnalysis.summary.monthlySavings)} <small>/mo</small></strong>
              </div>
            </div>
          </Container>
        </section>

        <section className="section" id="problem">
          <Container>
            <div className="section-heading"><Badge tone="purple">The cost challenge</Badge><h2>AI Costs Are Growing. Are You Tracking Them?</h2></div>
            <div className="three-grid">
              {[
                [CircleDollarSign, 'Expensive Models', 'Teams often use expensive models for tasks that do not require them.'],
                [Layers3, 'Hidden Token Waste', 'Repeated prompts and inefficient token usage increase API expenses.'],
                [BarChart3, 'No Clear Cost Visibility', 'Without workload-level analysis, it is difficult to identify optimization opportunities.'],
              ].map(([Icon, title, text]) => (
                <Card className="problem-card" key={title}><span className="icon-box"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></Card>
              ))}
            </div>
          </Container>
        </section>

        <section className="section section-tinted" id="how-it-works">
          <Container>
            <div className="section-heading"><Badge tone="blue">Three simple steps</Badge><h2>From usage data to a clearer cost plan</h2></div>
            <div className="steps-grid">
              {[
                [FileText, '01', 'Describe Your Workload', 'Enter your AI providers, models, requests, and token usage.'],
                [Gauge, '02', 'Analyze Your Costs', 'Compare current spending against suitable alternatives.'],
                [Sparkles, '03', 'Discover Potential Savings', 'View the cost breakdown and optimization recommendations.'],
              ].map(([Icon, number, title, text]) => (
                <Card className="step-card" key={title}><div className="step-top"><span className="icon-box"><Icon size={22} /></span><span className="step-number">{number}</span></div><h3>{title}</h3><p>{text}</p></Card>
              ))}
            </div>
          </Container>
        </section>

        <section className="section" id="features">
          <Container>
            <div className="section-heading"><Badge tone="purple">Capabilities</Badge><h2>Everything you need to reason about AI spend</h2></div>
            <div className="feature-grid">
              {[
                [CloudCog, 'Multi-Provider Cost Comparison', 'Compare providers and workload costs using backend-supplied metadata.'],
                [Bot, 'Model Recommendations', 'Review alternatives based on workload requirements and quality preferences.'],
                [Repeat2, 'Prompt Caching Opportunities', 'Identify when repeated context may be eligible for caching.'],
                [Clock3, 'Batch Processing Opportunities', 'Explore eligible asynchronous workloads and their possible benefits.'],
                [CircleDollarSign, 'Monthly and Annual Savings', 'View monthly and annualized opportunity estimates when returned by analysis.'],
                [FileText, 'Shareable Cost Reports', 'Create a report link after the backend successfully publishes your analysis.'],
              ].map(([Icon, title, text]) => (
                <Card className="feature-card" key={title}><span className="feature-icon"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p></Card>
              ))}
            </div>
          </Container>
        </section>

        <section className="section section-tinted">
          <Container>
            <div className="preview-banner">
              <div>
                <Badge tone="purple">Demo preview</Badge>
                <h2>See the report your team could use</h2>
                <p>A clean summary of monthly spend, model alternatives, and workload opportunities.</p>
              </div>
              <div className="preview-metrics">
                {[
                  ['Monthly AI spend', mockAnalysis.summary.currentMonthly],
                  ['Optimized monthly spend', mockAnalysis.summary.optimizedMonthly],
                  ['Potential savings', mockAnalysis.summary.monthlySavings],
                ].map(([label, value]) => <Card className="metric-mini" key={label}><span>{label}</span><strong>{formatCurrency(value)}</strong></Card>)}
              </div>
            </div>
          </Container>
        </section>

        <section className="section" id="why-meterline">
          <Container className="why-grid">
            <div><Badge tone="blue">Why Meterline</Badge><h2>Built for clear decisions, not inflated promises</h2></div>
            <div className="why-list">
              {['Transparent cost calculations', 'Workload-specific recommendations', 'Clear pricing assumptions', 'No mandatory account creation', 'Actionable optimization insights'].map((item) => (
                <div key={item}><span><ShieldCheck size={18} /></span>{item}</div>
              ))}
            </div>
          </Container>
        </section>

        <section className="section" id="faq">
          <Container className="faq-grid">
            <div className="faq-heading"><Badge tone="purple">FAQ</Badge><h2>Questions, answered</h2></div>
            <div className="accordion">
              {faqs.map(([question, answer], index) => (
                <div className={`faq-item ${openFaq === index ? 'open' : ''}`} key={question}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                    <span>{question}</span><ChevronDown size={20} />
                  </button>
                  {openFaq === index && <p>{answer}</p>}
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="final-cta">
          <Container>
            <div className="cta-panel">
              <div><h2>Your AI Spend Has Room to Get Smarter.</h2><p>Find opportunities to optimize your LLM infrastructure.</p></div>
              <Link to="/calculator"><Button>Calculate My Savings <ArrowRight size={17} /></Button></Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
export default Home
