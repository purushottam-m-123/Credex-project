import { useState } from 'react'
import PageHeader from '../components/dashboard/PageHeader'

const initial = [
  ['Model Switching','Evaluate a lower-cost model for the balanced-quality support workload.','High Impact','Easy','Not Started','Requires workload testing'],
  ['Prompt Caching','Repeated product context may qualify for provider-supported caching.','High Impact','Moderate','Not Started','Eligibility depends on provider'],
  ['Token Reduction','Limit unnecessary response and prompt context.','Medium Impact','Easy','In Progress','May affect response detail'],
  ['Batch Processing','Move eligible asynchronous summarization jobs to batch APIs.','Medium Impact','Advanced','Not Started','Adds processing latency'],
  ['Workload Routing','Route small classification tasks to a lower-cost model.','High Impact','Moderate','Implemented','Validate quality before rollout'],
]

const OptimizationCenter = () => {
  const [items,setItems] = useState(initial)
  const update=(index,status)=>setItems((value)=>value.map((item,i)=>i===index?[...item.slice(0,4),status,item[5]]:item))
  return (
    <>
      <PageHeader title="Your AI Optimization Center" description="Recommendations only. Meterline does not automatically change production infrastructure." />
      <div className="optimization-grid">{items.map((item,index)=>{const [title,description,priority,effort,status,risk]=item;return <article className="dashboard-card recommendation-card" key={title}><div className="recommendation-head"><span className={`status-badge ${priority==='High Impact'?'warning':'neutral'}`}>{priority}</span><span>{effort} effort</span></div><h3>{title}</h3><p>{description}</p><dl><div><dt>Status</dt><dd><select value={status} onChange={(event)=>update(index,event.target.value)}><option>Not Started</option><option>In Progress</option><option>Implemented</option><option>Dismissed</option></select></dd></div><div><dt>Potential risk</dt><dd>{risk}</dd></div></dl></article>})}</div>
    </>
  )
}
export default OptimizationCenter
