import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import PageHeader from '../components/dashboard/PageHeader'
import { modelCatalog } from '../data/advancedMockData'

const ModelExplorer = () => {
  const [provider,setProvider] = useState('All')
  const [search,setSearch] = useState('')
  const [selected,setSelected] = useState([])
  const visible = useMemo(()=>modelCatalog.filter((item)=>(provider==='All'||item.provider===provider)&&item.name.toLowerCase().includes(search.toLowerCase())),[provider,search])
  const toggle=(id)=>setSelected((value)=>value.includes(id)?value.filter((item)=>item!==id):value.length<4?[...value,id]:value)
  return (
    <>
      <PageHeader title="Explore and Compare AI Models" description="Model discovery uses catalog metadata only. Pricing fields remain unavailable until supplied." />
      <div className="workload-toolbar"><label className="search-field"><Search size={16}/><input value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Search models..." /></label><select value={provider} onChange={(event)=>setProvider(event.target.value)}><option>All</option><option>OpenAI</option><option>Anthropic</option><option>Google</option></select></div>
      <div className="model-grid">{visible.map((item)=><article className={`model-card ${selected.includes(item.id)?'selected':''}`} key={item.id}><div className="model-card-head"><span className="provider-dot">{item.provider[0]}</span><button type="button" onClick={()=>toggle(item.id)}>{selected.includes(item.id)?'Selected':'Compare'}</button></div><h3>{item.name}</h3><p>{item.provider}</p><dl><div><dt>Input / 1M tokens</dt><dd>{item.input ?? 'Unavailable'}</dd></div><div><dt>Output / 1M tokens</dt><dd>{item.output ?? 'Unavailable'}</dd></div><div><dt>Context window</dt><dd>{item.context ?? 'Unavailable'}</dd></div></dl><div className="capability-list">{item.capabilities.map((capability)=><span key={capability}>{capability}</span>)}</div><small>Source: {item.source}</small></article>)}</div>
      {selected.length>0&&<section className="dashboard-card"><div className="dashboard-card-head"><div><span>Comparison</span><h2>{selected.length} selected models</h2></div></div><div className="table-scroll"><table className="dashboard-table"><thead><tr><th>Model</th><th>Input cost</th><th>Output cost</th><th>Context</th><th>Recommendation</th></tr></thead><tbody>{selected.map((id)=>{const item=modelCatalog.find((entry)=>entry.id===id);return <tr key={id}><td><strong>{item.name}</strong><small>{item.provider}</small></td><td>Unavailable</td><td>Unavailable</td><td>Unavailable</td><td><span className="status-badge warning">Pricing missing</span></td></tr>})}</tbody></table></div></section>}
    </>
  )
}
export default ModelExplorer
