'use client'
import {useEffect,useState} from 'react'
import {sample,keys,options,cost,restore,type Line} from './engine'
const key='ledger-v1'
const usd=(n:number)=>n>0&&n<0.01?'<$0.01':n.toLocaleString('en-US',{currency:'USD',style:'currency'})
export default function Home(){
  const [rows,set]=useState<Line[]|null>(null)
  const [status,message]=useState('Loading…')
  useEffect(()=>{
    try{set(restore(localStorage.getItem(key)))}catch{set([sample])}
  },[])
  useEffect(()=>{
    if(!rows)return
    try{localStorage.setItem(key,JSON.stringify(rows));message('Saved on this device')}
    catch{message('Storage unavailable • temporary edits')}
  },[rows])
  const lines=rows??[sample]
  const costs=lines.map(cost)
  const input=costs.reduce((s,c)=>s+(c?.input??0),0)
  const output=costs.reduce((s,c)=>s+(c?.output??0),0)
  const total=input+output
  const money=(n:number)=>costs.every(Boolean)?usd(n):'—'
  return <main>
    <header><strong><i>◩</i> Tokenledger</strong><small>{status}</small></header>
    <small>METERLINE &nbsp; / &nbsp; API COST CALCULATOR</small>
    <h1>What does your AI cost?</h1>
    <p>Replace the sample model and rates with the prices on your bill. All amounts are in USD.</p>
    <div className="grid"><section>
      {lines.map((row,i)=><article key={i}>
        <div><b>Workload {i+1}</b>{lines.length>1&&<button onClick={()=>set(lines.filter((_,j)=>j!==i))}>Remove</button>}</div>
        <div className="form">{keys.map(k=>{
          const choices=options[k as keyof typeof options]
          const edit=(v:string)=>set(lines.map((r,j)=>i===j?{...r,[k]:v}:r))
          return <label key={k}>{k}{choices?
            <select value={row[k]} onChange={e=>edit(e.target.value)}>{choices.map(v=><option key={v}>{v}</option>)}</select>:
            <input type={k==='Model'?'text':'number'} value={row[k]} required min="0" max={k.includes('%')?100:1e12} step={k.includes('request')?1:'any'} onChange={e=>edit(e.target.value)}/>}</label>
        })}</div>
        <footer>{costs[i]?usd(costs[i]!.total)+' / month':'Check the highlighted fields. Use whole counts and percentages from 0 to 100.'}</footer>
      </article>)}
      <button className="add" onClick={()=>set([...lines,{...sample,Model:'','Monthly requests':'0','Input $ / million':'','Output $ / million':''}])}>＋ Add workload</button>
    </section>
    <aside aria-live="polite"><small>MONTHLY ESTIMATE</small><h2>{money(total)}</h2>
      <div className="bar"><div style={{width:total&&costs.every(Boolean)?input/total*100+'%':'0%'}}/></div>
      <div><span>Input tokens</span>{money(input)}</div><div><span>Output tokens</span>{money(output)}</div>
      <hr/><div><b>Annual estimate</b>{money(total*12)}</div>
      <details><summary>How is this calculated?</summary>Multiply each token count by its rate, add the two amounts and multiply by monthly requests. Divide by one million. Annual cost assumes 12 identical months.</details>
      <p>Standard rates only. Quality, prefix and batch settings are saved for future comparisons.</p>
    </aside></div>
  </main>
}
