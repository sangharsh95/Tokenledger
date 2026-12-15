import {createHmac} from 'node:crypto'
import {instruction,schema,parseDrafts} from '../../intake'
const reply=(error:string,status:number)=>Response.json({error},{status})
async function readText(req:Request){
 if(!req.headers.get('content-type')?.startsWith('application/json'))throw Error()
 const reader=req.body?.getReader()
 if(!reader)throw Error()
 const chunks:Uint8Array[]=[]
 let length=0
 while(true){
  const {done,value}=await reader.read()
  if(done)break
  length+=value.length
  if(length>8192){await reader.cancel();throw Error()}
  chunks.push(value)
 }
 const {text}=JSON.parse(Buffer.concat(chunks).toString())
 if(typeof text!=='string'||text.trim().length<8||text.length>1200)throw Error()
 return text.trim()
}
export async function POST(req:Request){
 let text:string
 try{text=await readText(req)}catch{return reply('Enter 8–1,200 characters.',400)}
 const {GEMINI_API_KEY:key,SUPABASE_URL:url,SUPABASE_SERVICE_ROLE_KEY:secret}=process.env
 if(!key||!url||!secret)return reply('AI setup is incomplete.',503)
 // Only trust the edge-provided address on Vercel. Other hosts share one bucket.
 const ip=process.env.VERCEL==='1'?req.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim():'local'
 const bucket=createHmac('sha256',secret).update(ip||'unknown').digest('hex')
 try{
  const quota=await fetch(url+'/rest/v1/rpc/reserve_intake',{method:'POST',redirect:'error',cache:'no-store',
   headers:{apikey:secret,Authorization:'Bearer '+secret,'Content-Type':'application/json'},
   body:JSON.stringify({client_hash:bucket}),signal:AbortSignal.timeout(3000)})
  if(!quota.ok)return reply('Usage checks are unavailable.',503)
  if(await quota.json()!==true)return reply('AI usage limit reached. Try later.',429)
  const res=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{
   method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),cache:'no-store',
   headers:{'Content-Type':'application/json','x-goog-api-key':key,'Api-Revision':'2026-05-20'},
   body:JSON.stringify({model:'gemini-4-hydrogen',store:false,input:instruction+JSON.stringify(text),
     generation_config:{max_output_tokens:2048},response_format:{type:'text',mime_type:'application/json',schema}})
  })
  if(!res.ok)return reply('Gemini could not process this description.',502)
  const data=await res.json()
  const blocks=data.steps?.filter((s:{type:string})=>s.type==='model_output').at(-1)?.content??data.outputs
  const raw=data.output_text??blocks?.filter((b:{type:string})=>b.type==='text').map((b:{text:string})=>b.text).join('')
  return Response.json({drafts:parseDrafts(JSON.parse(raw))})
 }catch{return reply('AI timed out or returned an invalid workload.',502)}
}
