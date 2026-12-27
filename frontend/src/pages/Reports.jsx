import { useMemo, useState } from 'react'
import { Download, Printer, Search, Share2 } from 'lucide-react'
import toast from 'react-hot-toast'
import PageHeader from '../components/dashboard/PageHeader'
import { demoReports } from '../data/advancedMockData'
import { formatCurrency } from '../utils/formatCurrency'

const Reports = () => {
  const [search,setSearch] = useState('')
  const [selected,setSelected] = useState([])
  const visible=useMemo(()=>demoReports.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase())||(item.date.includes(search))),[search])
  const toggle=(id)=>setSelected((value)=>value.includes(id)?value.filter((item)=>item!==id):value.length<2?[...value,id]:value)
  const exportFile=(type)=>{
    const content=type==='json'?JSON.stringify(visible,null,2):['Name,Date,Spending,Savings',...visible.map((item)=>`${item.name},${item.date},${item.spending},${item.savings}`)].join('\n')
    const blob=new Blob([content],{type:type==='json'?'application/json':'text/csv'})
    const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=`meterline-reports.${type==='json'?'json':'csv'}`;link.click();URL.revokeObjectURL(url);toast.success(`${type.toUpperCase()} exported`)
  }
  return (
    <>
      <PageHeader title="Cost Report Center" description="Search, export, compare, and share demo reports." actions={<button className="btn btn-primary" type="button" onClick={()=>toast.success('A demo report would be generated')}>Generate Report</button>} />
      <div className="workload-toolbar"><label className="search-field"><Search size={16}/><input value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Search reports..." /></label><button className="btn btn-secondary" type="button" onClick={()=>exportFile('csv')}>Export CSV</button><button className="btn btn-secondary" type="button" onClick={()=>exportFile('json')}><Download size={16}/> Export JSON</button></div>
      <section className="dashboard-card"><div className="table-scroll"><table className="dashboard-table"><thead><tr><th>Select</th><th>Report</th><th>Date</th><th>Workloads</th><th>Spending</th><th>Savings</th><th>Status</th><th>Actions</th></tr></thead><tbody>{visible.map((item)=><tr key={item.id}><td><input type="checkbox" checked={selected.includes(item.id)} onChange={()=>toggle(item.id)} /></td><td><strong>{item.name}</strong></td><td>{item.date}</td><td>{item.workloads}</td><td>{formatCurrency(item.spending)}</td><td>{formatCurrency(item.savings)}</td><td><span className="status-badge success">{item.status}</span></td><td><div className="row-actions"><button type="button" title="Copy share URL" onClick={()=>navigator.clipboard?.writeText(`${window.location.origin}/report/meterline-demo-report`)}><Share2 size={15}/></button><button type="button" title="Print" onClick={()=>window.print()}><Printer size={15}/></button></div></td></tr>)}</tbody></table></div></section>
      {selected.length===2&&<section className="dashboard-card"><div className="dashboard-card-head"><div><span>Comparison</span><h2>Selected report comparison</h2></div></div><div className="report-comparison">{selected.map((id)=>{const item=demoReports.find((entry)=>entry.id===id);return <article key={id}><h3>{item.name}</h3><p>{formatCurrency(item.spending)} spending</p><p>{formatCurrency(item.savings)} potential savings</p><p>{item.workloads} workloads</p></article>})}</div></section>}
    </>
  )
}
export default Reports
