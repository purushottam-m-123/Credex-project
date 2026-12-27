import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity, BarChart3, Bell, Boxes, ChevronLeft, ChevronRight, Command,
  Gauge, LayoutDashboard, Lightbulb, Menu, Moon, PieChart, Search,
  Settings, SlidersHorizontal, Sun, WalletCards, Workflow, X,
} from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'

const navItems = [
  { section: 'Workspace', items: [
    { to: '/overview', label: 'Overview', icon: LayoutDashboard },
    { to: '/calculator', label: 'Cost Calculator', icon: Gauge },
    { to: '/workloads', label: 'Workloads', icon: Boxes },
  ]},
  { section: 'Intelligence', items: [
    { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/models', label: 'Model Explorer', icon: Activity },
    { to: '/scenarios', label: 'Scenario Lab', icon: SlidersHorizontal },
    { to: '/optimization', label: 'Optimization Center', icon: Lightbulb },
  ]},
  { section: 'Planning', items: [
    { to: '/forecast', label: 'Forecast', icon: PieChart },
    { to: '/budget', label: 'Budget Planner', icon: WalletCards },
    { to: '/token-insights', label: 'Token Insights', icon: Workflow },
    { to: '/reports', label: 'Reports', icon: Activity },
  ]},
]

const DashboardLayout = () => {
  const { collapsed, setCollapsed, theme, setTheme } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handler = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => setMobileOpen(false), [location.pathname])

  const commands = [
    ['Open Dashboard', '/overview'],
    ['Create Workload', '/workloads'],
    ['Start Analysis', '/calculator'],
    ['Open Model Explorer', '/models'],
    ['Create Scenario', '/scenarios'],
    ['Open Reports', '/reports'],
  ]
  const visibleCommands = commands.filter(([label]) => label.toLowerCase().includes(search.toLowerCase()))
  const title = location.pathname.split('/').filter(Boolean).map((part) => part.replace(/-/g, ' ')).join(' ') || 'Overview'

  return (
    <div className={`dashboard-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <aside className={`dashboard-sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <span className="brand-mark">M</span>
          {!collapsed && <span>Meterline</span>}
          <button className="sidebar-close" type="button" onClick={() => setMobileOpen(false)} aria-label="Close sidebar"><X size={18} /></button>
        </div>
        <div className="workspace-switcher">
          <span className="workspace-avatar">AP</span>
          {!collapsed && <div><strong>Acme AI</strong><small>Demo workspace</small></div>}
        </div>
        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          {navItems.map((group) => (
            <div className="nav-group" key={group.section}>
              {!collapsed && <span className="nav-section">{group.section}</span>}
              {group.items.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} title={collapsed ? label : undefined} className={({ isActive }) => isActive ? 'active' : ''}>
                  <Icon size={18} /><span>{label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <NavLink to="/settings" className={({ isActive }) => isActive ? 'active' : ''}><Settings size={18} /><span>Settings</span></NavLink>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button className="mobile-menu" type="button" onClick={() => setMobileOpen(true)} aria-label="Open sidebar"><Menu size={20} /></button>
            <button className="collapse-button" type="button" onClick={() => setCollapsed((value) => !value)} aria-label="Collapse sidebar">
              {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
            </button>
            <div className="breadcrumbs"><span>Meterline</span><b>/</b><strong>{title}</strong></div>
          </div>
          <div className="topbar-actions">
            <button className="command-trigger" type="button" onClick={() => setCommandOpen(true)}><Search size={16} /><span>Search</span><kbd>Ctrl K</kbd></button>
            <button className="icon-button" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <div className="notification-wrap">
              <button className="icon-button" type="button" onClick={() => setNotificationsOpen((value) => !value)} aria-label="Notifications"><Bell size={17} /><i /></button>
              {notificationsOpen && (
                <div className="notifications-panel">
                  <strong>Notifications</strong>
                  <p>Budget threshold reached for Production.</p>
                  <p>A new optimization scenario was created.</p>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="dashboard-content"><Outlet /></main>
      </div>

      {commandOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setCommandOpen(false)}>
          <div className="command-palette" role="dialog" aria-label="Command menu">
            <div className="command-search"><Search size={18} /><input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search pages and actions..." /><button type="button" onClick={() => setCommandOpen(false)}><Command size={15} /> ESC</button></div>
            <div className="command-list">
              {visibleCommands.map(([label, path]) => <button type="button" key={path} onClick={() => { navigate(path); setCommandOpen(false); setSearch('') }}>{label}<span>{path}</span></button>)}
              {!visibleCommands.length && <p>No matching commands</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardLayout
