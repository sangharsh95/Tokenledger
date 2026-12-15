'use client'
import {useState} from 'react'
export default function ShareReport({lines,commit,saved}){
 const [busy,setBusy]=useState(false)
 const [result,setResult]=useState({})
 const high=saved>1000,low=saved<50
 async function submit(e){
  e.preventDefault()
  const form=e.currentTarget
  const mail=e.nativeEvent.submitter?.value==='mail'
  const f=new FormData(form)
  const contact=mail?{email:f.get('email').trim(),company:f.get('company'),role:f.get('role'),spend:f.get('spend'),alerts:f.has('alerts'),call:f.has('call')}:null
  if(mail&&!contact.email){setResult({error:'Enter your email to receive the report.'});return}
  setBusy(true);setResult({})
  try{
    const res=await fetch('/api/reports',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lines,commit,contact})})
    setResult(await res.json())
  }catch{setResult({error:'Connection interrupted. Check your inbox before retrying.'})}
  finally{setBusy(false)}
 }
 return <form className="sharebox" onSubmit={submit}>
  <small>REPORT SNAPSHOT</small>
  <h3>{high?'Review your savings with Meterline':low?'Your potential savings are modest':'Keep a copy of this estimate'}</h3>
  <p>Anyone with the link can see models, task types, volumes, costs and savings. Contact details stay private. Links capture the values at the time you save.</p>
  <button disabled={busy} type="submit" formNoValidate value="link">Create link without email</button>
  <details open={high||low}><summary>Email me a report</summary>
   <label>Email<input type="email" name="email" maxLength={254} autoComplete="email"/></label>
   <label>Company (optional)<input name="company" maxLength={100}/></label>
   <label>Role (optional)<input name="role" maxLength={100}/></label>
   <label>Monthly AI spend (optional)<select name="spend"><option value="">Prefer not to say</option>
   {['Under $100','$100–999','$1,000–9,999','$10,000+'].map(v=><option key={v}>{v}</option>)}</select></label>
   {low&&<label className="toggle"><input name="alerts" type="checkbox"/>Notify me when prices drop for my stack</label>}
   {high&&<label className="toggle"><input name="call" type="checkbox"/>Request a call with Meterline</label>}
   <p>Sending saves these contact details for the report and any selected follow-up.</p>
   <button disabled={busy} type="submit" value="mail">Email report</button>
  </details>
  <div role="status">{busy?'Saving…':result.error||result.message}</div>
  {result.link&&<><a href={result.link} target="_blank" rel="noreferrer">Open saved report ↗</a>
   <input readOnly aria-label="Saved link" value={result.link} onFocus={e=>e.target.select()}/>
   <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(result.link);setResult({...result,message:'Copied.'})}catch{setResult({...result,message:'Select the link and press Ctrl+C.'})}}}>Copy link</button></>}
 </form>
}
