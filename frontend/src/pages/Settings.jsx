import { useApp } from '../context/AppContext'
import PageHeader from '../components/dashboard/PageHeader'

const Settings = () => {
  const { theme,setTheme,currency,setCurrency } = useApp()
  return (
    <>
      <PageHeader title="Workspace Settings" description="Local display preferences. No account security or authentication settings are simulated." demo={false}/>
      <div className="settings-grid">
        <section className="dashboard-card settings-section"><h2>General Preferences</h2><label>Theme<select value={theme} onChange={(event)=>setTheme(event.target.value)}><option value="light">Light</option><option value="dark">Dark</option></select></label><label>Currency display<select value={currency} onChange={(event)=>setCurrency(event.target.value)}><option>USD</option><option>INR</option><option>EUR</option></select></label><p>Currency preferences do not perform a conversion unless exchange rates are supplied by a backend.</p></section>
        <section className="dashboard-card settings-section"><h2>Dashboard Defaults</h2><label>Default date range<select><option>Last 30 days</option><option>Last 7 days</option><option>Last 90 days</option></select></label><label>Default provider<select><option>All providers</option><option>OpenAI</option><option>Anthropic</option><option>Google Gemini</option></select></label><label>Pricing display<select><option>Per million tokens</option><option>Per thousand tokens</option></select></label></section>
        <section className="dashboard-card settings-section"><h2>Notifications</h2><label className="toggle-row"><span>Demo budget alerts</span><input type="checkbox" defaultChecked /></label><label className="toggle-row"><span>Optimization updates</span><input type="checkbox" defaultChecked /></label><p>Real email and push notifications require backend integration.</p></section>
        <section className="dashboard-card settings-section"><h2>Data Privacy</h2><p>Public reports should expose only explicitly public fields. Lead details and internal IDs must remain private. This frontend does not store backend secrets.</p></section>
      </div>
    </>
  )
}
export default Settings
