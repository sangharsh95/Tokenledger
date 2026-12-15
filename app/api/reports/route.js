import {createHmac} from 'node:crypto'
import {db} from '../../reportDb'
import {snapshot,contact} from '../../reportLogic'
const fail=(error,status)=>Response.json({error},{status})
export async function POST(req){
 if(!req.headers.get('content-type')?.startsWith('application/json'))return fail('JSON required.',415)
 let report,lead
 try{
  const reader=req.body.getReader()
  const chunks=[]
  let bytes=0
  while(true){
   const {done,value}=await reader.read()
   if(done)break
   bytes+=value.length
   if(bytes>24000){await reader.cancel();return fail('Report too large.',413)}
   chunks.push(value)
  }
  const data=JSON.parse(Buffer.concat(chunks).toString())
  report=snapshot(data.lines,data.commit)
  lead=contact(data.contact)
 }catch{return fail('Check the email and workload fields. Use 1 to 12 workloads.',400)}
 const {RESEND_API_KEY:key,REPORT_FROM:from,SUPABASE_SERVICE_ROLE_KEY:secret}=process.env
 if(lead&&(!key||!from))return fail('Email is not configured. Choose Create link instead.',503)
 let link
 try{
  const origin=process.env.SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:3000')
  const base=new URL(origin)
  if(base.protocol!=='https:'&&base.hostname!=='localhost')throw Error()
  const hash=v=>createHmac('sha256',secret).update(v).digest('hex')
  const ip=process.env.VERCEL==='1'?req.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim():'local'
  const id=await db('rpc/tl_save',{p_snapshot:report,p_contact:lead,p_client:hash(ip||'unknown'),p_recipient:lead?hash(lead.email):null})
  if(!id)return fail('Save limit reached. Try again later.',429)
  link=new URL('/report/'+id,base).href
 }catch{return fail('Could not save. Check reports.sql and Supabase settings.',503)}
 let message='Link created.'
 if(lead){
   let sent=false
   try{
    const res=await fetch('https://api.resend.com/emails',{method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),
     headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
     body:JSON.stringify({from,to:[lead.email],subject:'Your Tokenledger report',text:'View your cost estimate at '+link+'\nAnyone with this link can view the workload details.'})})
    sent=res.ok
   }catch{}
   message=sent?'Email accepted by Resend. Check your inbox.':'Report saved. Email could not be confirmed. Copy your link below.'
 }
 return Response.json({link,message})
}
