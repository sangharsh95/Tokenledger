'use client'
import ShareReport from './ShareReport'
import './share.css'
import IntakePanel from './IntakePanel'
import './intake.css'
import {useEffect,useState} from 'react'
import {sample,keys,options,cost,restore} from './engine'
import {catalog,rates,tier} from './catalog'
import {optimize,levers,type Workload as Saved} from './optimizer'
function quote(row:Saved){
  const model=catalog.find(m=>m.name===row.selection&&m.provider===row.Provider)
  if(!model)return {line:row}
  const price=rates(model,Number(row['Input tokens / request']),!!row.offPeak)
  const line={...row,Model:model.name,'Input $ / million':String(price.input),'Output $ / million':String(price.output)}
  return {line,model,price}
}
const key='ledger-v1'
const usd=(n:number)=>n>0&&n<0.01?'<$0.01':n.toLocaleString('en-US',{currency:'USD',style:'currency'})
export default function Home(){
  const [commit,setCommit]=useState(false)
  const [rows,set]=useState<Saved[]|null>(null)
  const [status,message]=useState('Loading…')
  useEffect(()=>{
    try{set(restore(localStorage.getItem(key)))}catch{set([sample])}
  },[])
  useEffect(()=>{
    if(!rows)return
    try{localStorage.setItem(key,JSON.stringify(rows));message('Saved on this device')}
    catch{message('Storage unavailable • temporary edits')}
  },[rows])
  const quotes=(rows??[sample]).map(quote)
  const lines=quotes.map(q=>q.line)
  const costs=lines.map((r,i)=>quotes[i].price?.unsupported?null:cost(r))
  const input=costs.reduce((s,c)=>s+(c?.input??0),0)
  const output=costs.reduce((s,c)=>s+(c?.output??0),0)
  const total=input+output
  const money=(n:number)=>costs.every(Boolean)?usd(n):'—'
  const reports=lines.map(line=>optimize(line,commit))
  const valid=reports.every(Boolean)
  const final=reports.reduce((sum,r)=>sum+(r?.final??0),0)
  const saved=reports.reduce((sum,r)=>sum+(r?.saved??0),0)
  const parts=levers.map((_,j)=>reports.reduce((sum,r)=>sum+(r?.parts[j]??0),0))
  return <main>
    <header><strong><i>◩</i> Tokenledger</strong><small>{status}</small></header>
    <small>METERLINE &nbsp; / &nbsp; API COST CALCULATOR</small>
    <h1>What does your AI cost?</h1>
    <p>Choose a model to load its published rates, or enter custom prices from your bill. The starting example uses fictional rates.</p>
    <IntakePanel apply={next=>{set(next);setCommit(false)}}/>
    <div className="grid"><section>
      {lines.map((row,i)=>{
        const {model,price}=quotes[i]
        const report=reports[i]
        const update=(patch:Partial<Saved>)=>set(lines.map((r,j)=>i===j?{...r,...patch}:r))
        const select=(name:string)=>update({selection:name,Model:name,offPeak:false,'Input $ / million':'','Output $ / million':''})
        return <article key={i}>
        <div><b>Workload {i+1}</b>{lines.length>1&&<button onClick={()=>set(lines.filter((_,j)=>j!==i))}>Remove</button>}</div>
        <div className="form">{keys.map(k=>{
          const choices=options[k as keyof typeof options]
          const edit=(v:string)=>k==='Provider'?update({Provider:v,selection:'',Model:'',offPeak:false,'Input $ / million':'','Output $ / million':''}):update({[k]:v})
          if(k==='Model')return <label key={k}>Model<select value={model?.name??''} onChange={e=>select(e.target.value)}>
            <option value="">Custom rates</option>
            {catalog.filter(m=>m.provider===row.Provider).map(m=><option key={m.name}>{m.name}</option>)}
          </select></label>
          return <label key={k}>{k}{choices?
            <select value={row[k]} onChange={e=>edit(e.target.value)}>{choices.map(v=><option key={v}>{v}</option>)}</select>:
            <input readOnly={!!model&&k.includes("$")} type="number" value={row[k]} required min="0" max={k.includes('%')?100:1e12} step={k.includes('request')?1:'any'} onChange={e=>edit(e.target.value)}/>}</label>
        })}</div>
        {!model&&<label>Custom model name<input value={row.Model} onChange={e=>update({Model:e.target.value})}/></label>}
        {model&&price&&<div className="rates">
          <b>{tier(model,options.Task.indexOf(row.Task))} · {row.Task}</b>
          {row.Provider==='DeepSeek'&&<label>Traffic window<select value={row.offPeak?'off':'peak'} onChange={e=>update({offPeak:e.target.value==='off'})}><option value="peak">Peak</option><option value="off">Off-peak</option></select>Peak hours are 01–04 and 06–10 UTC on weekdays except Chinese public holidays. Split mixed traffic into two workloads.</label>}
          <div>Cache read {price.read===null?'unverified':'$'+price.read+' / 1M'} · {row.Provider==='Anthropic'?'5 min ':row.Provider==='OpenAI'?'30 min ':''}Write {price.write===null?'not priced here':'$'+price.write+' / 1M'}</div>
          <div>{price.batch?'Batch rates per million · $'+price.input*price.batch+' in / $'+price.output*price.batch+' out':'Batch discount unverified'}</div>
          <a href={model.source} target="_blank" rel="noreferrer">Check provider pricing ↗</a>
        </div>}
        <footer>{price?.unsupported?'Above 272,000 input tokens. Select custom rates for long context.':costs[i]?usd(costs[i]!.total)+' / month':'Check the highlighted fields. Use whole counts and percentages from 0 to 100.'}</footer>
      {
          report&&<section className="plan">
            {model&&row.Quality===options.Quality[1]&&<label className="toggle"><input type="checkbox" checked={!!row.route} onChange={e=>update({route:e.target.checked})}/>Allow routing up to 30% to economy models for verified easy tasks</label>}
            <h3>{report.label}</h3>
            <b>{usd(report.base)} → {usd(report.final)} / month</b>
            <p>{!report.meets?'No eligible model at or below this list cost. Check the current quality target.':report.parts[1]>0?'Partial routing costs less than a full switch while retaining the current model for harder requests.':report.parts[0]>0?'Lowest estimated cost among eligible models at or below your current list cost.':'No cheaper eligible switch beats keeping this setup.'} Save {usd(report.saved)} monthly.</p>
            {report.choices.length>0&&<details open><summary>Compare eligible models · before commitment</summary>
            {report.choices.map(v=><div key={v.m.name} className="option"><div><b>{v.m.name}</b> · {v.level}<br/>{v.m.provider} · {v.level==='Economy'?'Test difficult cases':v.level==='Balanced'?'Check accuracy on edge cases':'Prioritizes complex tasks'}</div><b>{usd(v.net)}</b></div>)}</details>}
          </section>}
      </article>})}
      <button className="add" onClick={()=>set([...lines,{...sample,Model:'','Monthly requests':'0','Input $ / million':'','Output $ / million':''}])}>＋ Add workload</button>
    </section>
    <aside aria-live="polite"><small>MONTHLY ESTIMATE</small><h2>{money(total)}</h2>
      <div className="bar"><div style={{width:total&&costs.every(Boolean)?input/total*100+'%':'0%'}}/></div>
      <div><span>Input tokens</span>{money(input)}</div><div><span>Output tokens</span>{money(output)}</div>
      <hr/><div><b>Annual estimate</b>{money(total*12)}</div>
      <details><summary>How is this calculated?</summary>Multiply each token count by its rate, add the two amounts and multiply by monthly requests. Divide by one million. Annual cost assumes 12 identical months.</details>
      <hr/>
      <label className="toggle"><input type="checkbox" checked={commit} onChange={e=>setCommit(e.target.checked)}/>Model a 20% Meterline commitment</label>
      {valid?<section className="savings">
        <small>OPTIMISED MONTHLY COST</small><h2>{usd(final)}</h2>
        <b>Save {usd(saved)} / month · {usd(saved*12)} / year</b>
        {levers.map((name,j)=><div key={name} className="lever">{name}<strong>{usd(parts[j])}</strong><div><div style={{width:(saved?100*parts[j]/saved:0)+'%'}}/></div></div>)}
        <p>{saved>1000?'Explore a Meterline capacity review after validating these estimates.':saved<50?'Limited savings. Check again when prices change.':'Compare the shortlisted models on real prompts before switching.'}</p>
      </section>:<p>Complete the highlighted fields to see savings.</p>}
      <details><summary>Assumptions and limits</summary>Task ratings are provisional. Check quality and context limits before switching. Routing assumes 30% routine traffic as a conservative trial, only when enabled on balanced workloads. Batch jobs are removed before caching. We assume an 80% hit rate on repeated prefixes of at least 4,096 tokens and charge remaining writes at published or standard input rates. Storage and routing overhead are excluded. Commitment is hypothetical and applies to the remaining bill on supported catalog workloads only. Custom and preview inputs are excluded from commitment. Rates dated 15 Dec 2026.</details>
    {valid&&<ShareReport lines={lines} commit={commit} saved={saved}/>}</aside></div>
  </main>
}
