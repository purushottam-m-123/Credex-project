import { Link } from 'react-router-dom'
import { Gauge } from 'lucide-react'
import Container from './Container'

const Footer = () => (
  <footer className="footer">
    <Container>
      <div className="footer-grid">
        <div>
          <div className="brand footer-brand"><span className="brand-mark"><Gauge size={20} /></span><span>Meterline</span></div>
          <p>Measure, compare, and optimize LLM infrastructure costs with clearer analysis.</p>
        </div>
        <div>
          <h3>Product</h3>
          <Link to="/calculator">Cost Calculator</Link>
          <button type="button" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>Features</button>
        </div>
        <div>
          <h3>Resources</h3>
          <button type="button" onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })}>FAQ</button>
          <Link to="/privacy">Privacy Policy</Link>
          <span>Terms of Service — unavailable</span>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Meterline. All rights reserved.</div>
    </Container>
  </footer>
)
export default Footer
