import { Info } from 'lucide-react'

const MetricCard = ({ title, value, change, note, icon: Icon, tone = 'purple' }) => (
  <article className="metric-card">
    <div className="metric-head"><span>{title}</span>{Icon && <span className={`metric-icon metric-${tone}`}><Icon size={17} /></span>}</div>
    <strong>{value}</strong>
    <div className="metric-foot"><span className={change?.startsWith('+') ? 'positive' : ''}>{change}</span><span title={note} className="metric-info"><Info size={13} /></span></div>
  </article>
)
export default MetricCard
