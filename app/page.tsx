'use client'
import {useEffect,useState} from 'react'
import {sample,keys,options,cost,restore,type Line} from './engine'
import {catalog,rates,tier} from './catalog'
type Saved=Line & {selection?:string,offPeak?:boolean}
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
  return <main>
    <header><strong><i>◩</i> Tokenledger</strong><small>{status}</small></header>
    <small>METERLINE &nbsp; / &nbsp; API COST CALCULATOR</small>
    <h1>What does your AI cost?</h1>
    <p>Choose a model to load its published rates, or enter custom prices from your bill. The starting example uses fictional rates.</p>
    <div className="grid"><section>
      {lines.map((row,i)=>{
        const {model,price}=quotes[i]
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
      </article>})}
      <button className="add" onClick={()=>set([...lines,{...sample,Model:'','Monthly requests':'0','Input $ / million':'','Output $ / million':''}])}>＋ Add workload</button>
    </section>
    <aside aria-live="polite"><small>MONTHLY ESTIMATE</small><h2>{money(total)}</h2>
      <div className="bar"><div style={{width:total&&costs.every(Boolean)?input/total*100+'%':'0%'}}/></div>
      <div><span>Input tokens</span>{money(input)}</div><div><span>Output tokens</span>{money(output)}</div>
      <hr/><div><b>Annual estimate</b>{money(total*12)}</div>
      <details><summary>How is this calculated?</summary>Multiply each token count by its rate, add the two amounts and multiply by monthly requests. Divide by one million. Annual cost assumes 12 identical months.</details>
      <p>Standard rates only. Cache and batch rates are shown separately. Task tiers are provisional. Prices checked 15 Dec 2026.</p>
    </aside></div>
  </main>
}
