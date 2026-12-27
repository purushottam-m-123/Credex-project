import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Gauge } from 'lucide-react'
import Container from './Container'
import Button from '../common/Button'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const home = location.pathname === '/'
  const goSection = (id) => {
    setOpen(false)
    if (!home) {
      window.location.href = `/#${id}`
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <header className="navbar">
      <Container className="navbar-inner">
        <Link className="brand" to="/" aria-label="Meterline home">
          <span className="brand-mark"><Gauge size={20} /></span>
          <span>Meterline</span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          <button type="button" onClick={() => goSection('how-it-works')}>How It Works</button>
          <button type="button" onClick={() => goSection('features')}>Features</button>
          <button type="button" onClick={() => goSection('why-meterline')}>Why Meterline</button>
          <button type="button" onClick={() => goSection('faq')}>FAQ</button>
        </nav>
        <Link className="nav-cta" to="/calculator"><Button>Calculate My Savings</Button></Link>
        <button className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      {open && (
        <div className="mobile-nav">
          <button type="button" onClick={() => goSection('how-it-works')}>How It Works</button>
          <button type="button" onClick={() => goSection('features')}>Features</button>
          <button type="button" onClick={() => goSection('why-meterline')}>Why Meterline</button>
          <button type="button" onClick={() => goSection('faq')}>FAQ</button>
          <Link to="/calculator" onClick={() => setOpen(false)}>Calculate My Savings</Link>
        </div>
      )}
    </header>
  )
}
export default Navbar
