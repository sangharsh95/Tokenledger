'use client'
import {useState} from 'react'
import {fields,lists,limits,labels,parseDrafts,toLine,type Draft} from './intake'
const example='We run a support bot on GPT-6.2 Sol with 40k chats per month and tag 200k tickets monthly in a nightly batch.'
export default function IntakePanel({apply}:{apply:(lines:ReturnType<typeof toLine>[])=>void}){
 const [text,setText]=useState('')
 const [drafts,setDrafts]=useState<Draft[]>([])
 const [busy,setBusy]=useState(false)
 const [notice,say]=useState('')
 async function extract(){
  setBusy(true);say('Reading your description…')
  try{
   const response=await fetch('/api/intake',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({text}),signal:AbortSignal.timeout(18000)})
   const data=await response.json()
   if(!response.ok){say((data.error||'AI is unavailable.')+' Use the manual form below.');return}
   setDrafts(data.drafts);say('Review these AI suggestions. Check every field before applying.')
  }catch{say('Could not reach the AI service. Use the manual form below.')}
  finally{setBusy(false)}
 }
 function demo(){
  setText(example)
  const base={model:'GPT-6.2 Sol',task:'Chat',quality:'Good enough is fine',requests:40000,input:1000,output:250,prefix:0,batch:0,
   inferred:['quality','requests','input','output','prefix','batch','task']}
  setDrafts(parseDrafts({lines:[base,{...base,model:'',task:'Classification / extraction',requests:200000,batch:100}]}))
  say('Sample only. No API call was made. Choose a model for the second workload.')
 }
 return <section className="intake">
 <label htmlFor="description">Describe your workload</label>
 <textarea id="description" rows={3} maxLength={1200} disabled={busy||!!drafts.length} placeholder={example} value={text} onChange={e=>setText(e.target.value)}/>
 <small>{text.length}/1200 · AI sends this description to Gemini. Omit secrets and personal information.</small>
 {!drafts.length&&<div className="actions"><button className="primary" disabled={busy||text.trim().length<8} onClick={extract}>Extract with Gemini</button>
 <button disabled={busy} onClick={demo}>Try sample review</button></div>}
 <p role="status">{notice}</p>
 {drafts.length>0&&<form onSubmit={e=>{
   e.preventDefault()
   try{apply(drafts.map(toLine));setDrafts([]);setText('');say('Workloads applied. Review the estimates below.')}
   catch{say('Check all values and choose a supported model for each workload.')}
 }}>
 {drafts.map((d,i)=><fieldset key={i}><legend>Workload {i+1}</legend>
 <div className="form">{fields.map((k,j)=>{
  const edit=(v:string)=>setDrafts(drafts.map((r,n)=>n===i?{...r,[k]:v,inferred:r.inferred.filter(f=>f!==k)}:r))
  return <label key={k}>{labels[j]} {d.inferred.includes(k)&&<em>Inferred</em>}
   {lists[k]?<select required value={d[k]} onChange={e=>edit(e.target.value)}>
     {k==='model'&&<option value="">Select a model</option>}
     {lists[k]!.map(v=><option key={v}>{v}</option>)}</select>:
    <input required type="number" step="1" min={k==='requests'?1:0} max={limits[k]} value={d[k]} onChange={e=>edit(e.target.value)}/>}</label>
 })}</div></fieldset>)}
 <p>The calculator below still shows your previous entries. Applying these drafts replaces those entries on this device.</p>
 <div className="actions"><button type="submit" className="primary">Replace and calculate</button>
 <button type="button" onClick={()=>{setDrafts([]);say('Previous entries kept.')}}>Cancel review</button></div>
 </form>}
 </section>
}
